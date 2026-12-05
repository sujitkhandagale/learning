import java.lang.annotation.*;
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
@interface Topic { String value(); }
@Topic("advanced-java")
class Course {}
public class Main {
    public static void main(String[] args) {
        Topic topic = Course.class.getAnnotation(Topic.class);
        System.out.println(topic.value());
        System.out.println(Course.class.getSimpleName());
    }
}
