package co.za.subserve.subserve_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@EnableAsync
@SpringBootApplication
public class SubserveBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(SubserveBackendApplication.class, args);
	}

}
