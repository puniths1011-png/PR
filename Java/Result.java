class Result
{
    public static double Seventhsem(String studentId) {
        int sub1 = 85;
        int sub2 = 90;  
        int sub3 = 95;
        int sub4 = 80;
        int sub5 = 75;
        int sub6 = 88;
        double result=(sub1 + sub2 + sub3 + sub4 + sub5 + sub6) / 6.0;
        return result;
    }
    public static void main(String[] args) {
        System.out.println(Seventhsem("4MH22IS095"));
        double result=Seventhsem("4MH22IS095");
        System.out.println(result);
    }
}