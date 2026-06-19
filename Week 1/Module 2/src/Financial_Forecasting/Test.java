package Financial_Forecasting;


public class Test {

    public static void main(String[] args) {
        double initialInvestment = 10000;
        double growthRate = 0.08;
        int years = 5;

        System.out.println("Financial Forecasting - Recursive vs Iterative");
        System.out.println("Initial Investment: $" + initialInvestment);
        System.out.println("Growth Rate: " + (growthRate * 100) + "%");
        System.out.println("Years: " + years);
        System.out.println();

        double recursiveResult = FinancialForecaster.calculateFutureValueRecursive(initialInvestment, growthRate, years);
        System.out.println("Recursive Result: $" + String.format("%.2f", recursiveResult));

        double iterativeResult = FinancialForecaster.calculateFutureValueIterative(initialInvestment, growthRate, years);
        System.out.println("Iterative Result: $" + String.format("%.2f", iterativeResult));

        System.out.println("Results Match: " + (Math.abs(recursiveResult - iterativeResult) < 0.01));
    }
}

