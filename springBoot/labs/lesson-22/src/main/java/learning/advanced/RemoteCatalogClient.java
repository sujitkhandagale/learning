package learning.advanced;

import java.net.http.HttpClient;
import java.time.Duration;
import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
@Component
public class RemoteCatalogClient {
    private final RestClient client;
    public RemoteCatalogClient() {
        var http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build();
        var factory = new JdkClientHttpRequestFactory(http);
        factory.setReadTimeout(Duration.ofSeconds(3));
        client = RestClient.builder().requestFactory(factory).baseUrl("http://127.0.0.1:3000").build();
    }
    public String lessons() { return client.get().uri("/lessons").retrieve().body(String.class); }
}
