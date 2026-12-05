package com.portfolio.tushar;

import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class ContactController {

    private final RestClient http = RestClient.create();
    private final String to;
    private final String resendKey;

    public ContactController(@Value("${app.mail.to}") String to,
                             @Value("${app.resend.key}") String resendKey) {
        this.to = to; this.resendKey = resendKey;
    }

    @GetMapping("/health")
    public Map<String, String> health() { return Map.of("status", "ok"); }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> contact(@Valid @RequestBody ContactRequest req) {
        if (req.website() != null && !req.website().isBlank()) {
            return ResponseEntity.ok(Map.of("status", "ok"));   // honeypot: bot ko chupchap ok
        }
        try {
            if (resendKey.isBlank()) throw new IllegalStateException("RESEND_API_KEY not set");
            http.post()
                .uri("https://api.resend.com/emails")
                .header("Authorization", "Bearer " + resendKey)
                .body(Map.of(
                    "from", "Portfolio <onboarding@resend.dev>",
                    "to", new String[]{to},
                    "reply_to", req.email(),
                    "subject", "Portfolio message from " + req.name(),
                    "text", req.message() + "\n\n— " + req.name() + " <" + req.email() + ">"))
                .retrieve()
                .toBodilessEntity();
            return ResponseEntity.ok(Map.of("status", "ok"));
        } catch (Exception e) {
            System.err.println("Mail failed: " + e.getMessage());
            // 502 => frontend "Couldn't send" dikhayega, message chupchap gayab nahi hoga
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(Map.of("error", "send_failed"));
        }
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> invalid() {
        return ResponseEntity.badRequest().body(Map.of("error", "Please check the form fields."));
    }
}