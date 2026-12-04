package learning;

public record Topic(String title, boolean complete) {
    public Topic {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title is required");
        }
    }
}
