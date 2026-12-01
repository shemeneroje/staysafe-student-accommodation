package ie.staysafe.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.http.SessionCreationPolicy;

@Configuration
public class SecurityConfig {

    // configure the security rules for the StaySafe application
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            // temporarily disable CSRF while configuring the login process
            .csrf(csrf -> csrf.disable())

            // create a session only when one is needed
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
            )

            // temporarily allow requests while the login and session are connected
            .authorizeHttpRequests(auth -> auth
                .anyRequest().permitAll()
            );

        // return the configured security filter
        return http.build();
    }
}
