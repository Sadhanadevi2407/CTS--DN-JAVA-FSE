public class PatternMatching {
    
    static void check(Object obj) {
        switch (obj) {
            case Integer i -> System.out.println("Integer: " + i);
            case String s -> System.out.println("String: " + s);
            case Double d -> System.out.println("Double: " + d);
            case null -> System.out.println("Null");
            default -> System.out.println("Unknown Type");
        }
    }

    public static void main(String[] args) {
        check(10);
        check("Java");
        check(5.5);
    }
}

