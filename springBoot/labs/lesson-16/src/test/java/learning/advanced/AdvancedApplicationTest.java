package learning.advanced;
import java.net.URI;
import java.net.http.*;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.*;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;
import static org.junit.jupiter.api.Assertions.*;
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {
  "spring.security.user.name=tester", "spring.security.user.password=practice-test-only",
  "spring.datasource.url=jdbc:h2:mem:advanced_test;DB_CLOSE_DELAY=-1"
})
class AdvancedApplicationTest {
    @Autowired AdvancedStudyService service;
    @Autowired StudyLessonRepository lessons;
    @Value("${local.server.port}") int port;
    @Test @Transactional
    void persistsAndCompletesALesson() {
        var created = service.create(" Transactions ");
        assertEquals("Transactions", created.title());
        service.complete(created.id());
        assertTrue(lessons.findById(created.id()).orElseThrow().isDone());
        assertThrows(IllegalArgumentException.class, () -> service.create("  "));
    }
    @Test
    void requiresAuthenticationForTheReadApi() throws Exception {
        var client = HttpClient.newHttpClient();
        var uri = URI.create("http://127.0.0.1:" + port + "/advanced/lessons");
        assertEquals(401, client.send(HttpRequest.newBuilder(uri).GET().build(), HttpResponse.BodyHandlers.discarding()).statusCode());
        var token = Base64.getEncoder().encodeToString("tester:practice-test-only".getBytes(StandardCharsets.UTF_8));
        var request = HttpRequest.newBuilder(uri).header("Authorization", "Basic " + token).GET().build();
        assertEquals(200, client.send(request, HttpResponse.BodyHandlers.discarding()).statusCode());
    }
}
