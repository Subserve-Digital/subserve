package co.za.subserve.subserve_backend.controller.contactController;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

@RestController
@RequestMapping("/api/v1/contact")
public class ContactController {

    private static final String UNAVAILABLE_MSG =
            "The contact service is currently unavailable on Subserve. Please reach out to us tomorrow, " +
            "email info@subserve.co.za, or WhatsApp us on 0810727951.";

    private final RestClient restClient;
    private final String apiKey;
    private final String fromEmail;
    private final String toEmail;
    private final int dailyCap;

    private LocalDate trackedDate = LocalDate.now(ZoneId.of("Africa/Johannesburg"));
    private final AtomicInteger sentToday = new AtomicInteger(0);

    public ContactController(
            @Value("${resend.api-key}") String apiKey,
            @Value("${resend.from:noreply@subserve.co.za}") String fromEmail,
            @Value("${resend.to:subserve.co.za@gmail.com}") String toEmail,
            @Value("${resend.daily-cap:95}") int dailyCap
    ) {
        this.apiKey = apiKey;
        this.fromEmail = fromEmail;
        this.toEmail = toEmail;
        this.dailyCap = dailyCap;
        this.restClient = RestClient.builder()
                .baseUrl("https://api.resend.com")
                .build();
    }

    @PostMapping("/send")
    public ResponseEntity<Map<String, String>> sendContactMessage(@RequestBody Map<String, String> request) {
        LocalDate today = LocalDate.now(ZoneId.of("Africa/Johannesburg"));
        synchronized (this) {
            if (!today.equals(trackedDate)) {
                trackedDate = today;
                sentToday.set(0);
            }
            if (sentToday.get() >= dailyCap) {
                return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                        .body(Map.of("code", "DAILY_CAP_REACHED", "message", UNAVAILABLE_MSG));
            }
        }

        String fullName = request.getOrDefault("fullName", "");
        String contactInfo = request.getOrDefault("contactInfo", "");
        String serviceCategory = request.getOrDefault("serviceCategory", "General Inquiry");
        String messageContent = request.getOrDefault("message", "");

        String textBody = "You have received a new inquiry from your website contact form:\n\n"
                + "Name: " + fullName + "\n"
                + "Contact Info: " + contactInfo + "\n"
                + "Category: " + serviceCategory + "\n\n"
                + "Message:\n" + messageContent;

        Map<String, Object> payload = Map.of(
                "from", fromEmail,
                "to", List.of(toEmail),
                "subject", "New Inquiry: " + serviceCategory + " - " + fullName,
                "text", textBody
        );

        try {
            restClient.post()
                    .uri("/emails")
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(payload)
                    .retrieve()
                    .toBodilessEntity();

            sentToday.incrementAndGet();
            return ResponseEntity.ok(Map.of("message", "Inquiry sent successfully to Subserve Digital!"));
        } catch (RestClientResponseException ex) {
            if (ex.getStatusCode().value() == 429) {
                sentToday.set(dailyCap);
                return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                        .body(Map.of("code", "DAILY_CAP_REACHED", "message", UNAVAILABLE_MSG));
            }
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of("code", "PROVIDER_ERROR", "message", UNAVAILABLE_MSG));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of("code", "PROVIDER_ERROR", "message", UNAVAILABLE_MSG));
        }
    }
}