import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        long total = 0;
        for (int round = 0; round < 100; round++) {
            var batch = new ArrayList<String>();
            for (int i = 0; i < 1000; i++) batch.add("lesson-" + i);
            total += batch.size();
        }
        System.out.println(total);
    }
}
