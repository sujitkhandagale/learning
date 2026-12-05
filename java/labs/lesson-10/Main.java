sealed interface Format permits TextFormat, JsonFormat {
    String render(String title);
}
final class TextFormat implements Format {
    public String render(String title) { return "Lesson: " + title; }
}
final class JsonFormat implements Format {
    public String render(String title) { return "JSON format selected"; }
}
public class Main {
    public static void main(String[] args) {
        Format format = new TextFormat();
        System.out.println(format.render("Polymorphism"));
    }
}
