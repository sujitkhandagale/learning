package learning.advanced;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
@SpringBootApplication
@ConfigurationPropertiesScan
@EnableMethodSecurity
public class AdvancedApplication {
    public static void main(String[] args) { SpringApplication.run(AdvancedApplication.class, args); }
}
