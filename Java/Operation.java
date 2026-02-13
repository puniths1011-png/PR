class Addition{
    public static void add(){
        System.out.println(10+43);
    }
}
class multiplication{
    public static void mul(){
        System.out.println(10*43);
    }
}
class Substraction{
    public static void sub(){
        System.out.println(43-10);
    }
}

public class Operation {
    public static void main(String[] args) {
        Addition.add(); 
        multiplication.mul();
        Substraction.sub();
    }
}