package Ecommerce_Platform_Search_Function;

public class ProductSearch {

    public static Product searchByIdLinear(Product[] arr, int id){
        for(Product p : arr){
            if(p.getProductId()==id)return p;
        }
        return null;
    }

    public static Product searchByIdBinary(Product[] arr, int id){
        int left=0;
        int right=arr.length-1;
        while(left<=right){
            int mid = left+ (right-left)/2;
            int midId =  arr[mid].getProductId();
            if(midId==id)return arr[mid];
            else if(midId<id)left=mid+1;
            else right=mid-1;
        }
        return null;
    }
}
