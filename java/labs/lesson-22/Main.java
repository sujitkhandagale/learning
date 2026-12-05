sealed interface Result permits Success, Failure {}
record Success(String title) implements Result {}
record Failure(String message) implements Result {}
public class Main {
    static String describe(Result result) {
        return switch (result) {
            case Success(String title) -> "Loaded " + title;
            case Failure(String message) -> "Failed: " + message;
        };
    }
    public static void main(String[] args) {
        System.out.println(describe(new Success("Patterns")));
        System.out.println(describe(new Failure("missing")));
    }
}
