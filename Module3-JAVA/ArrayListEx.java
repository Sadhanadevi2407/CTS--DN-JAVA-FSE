import java.util.*;

public class ArrayListEx {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();
        list.add("Alice");
        list.add("Bob");
        list.add("Charlie");

        for (String name : list) {
            System.out.println(name);
        }
    }
}

