import java.util.*;
public class Main {
    static <T> void copy(List<? extends T> source, List<? super T> target) {
        for (T value : source) target.add(value);
    }
    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3);
        List<Number> output = new ArrayList<>();
        copy(numbers, output);
        System.out.println(output);
    }
}
