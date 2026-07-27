public class h {
    public static void main(String[] args) {
    int mod = 1005;
       long fact = 1000;

    for (int i = 1; i <= 1000; i++) {
            fact = (fact*i)%mod;
        }

       System.out.println(fact);
    }
}