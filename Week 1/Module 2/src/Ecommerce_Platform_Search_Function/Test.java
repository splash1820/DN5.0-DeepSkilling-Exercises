package Ecommerce_Platform_Search_Function;

import java.util.Arrays;


public class Test {
    public static void main(String[] args) {
        Product[] productList = new Product[5];
        productList[0] = new Product(1,"earphones","electronics");
        productList[3] = new Product(4,"T-shirt","textile");
        productList[1] = new Product(2,"Oats","food");
        productList[4] = new Product(5,"iPhone","electronics");
        productList[2] = new Product(3,"ball","sports");

        //Linear Search
        Product p1 = ProductSearch.searchByIdLinear(productList,5);
        if(p1!=null)System.out.println("Found product: "+p1+"\nUsing Linear Search Algorithm");

        //Binary Search
        Arrays.sort(productList, (a,b)->a.getProductId()-b.getProductId());
        Product p2 =  ProductSearch.searchByIdBinary(productList,5);
        if(p2!=null)System.out.println("Found product: "+p2+"\nUsing Binary Search Algorithm\n");
    }
}
