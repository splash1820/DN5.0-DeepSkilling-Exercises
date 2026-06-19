package FactoryMethodPatternExample;

public class ConcreteExcelDocument implements ExcelDocument {
    @Override
    public void open() {
        System.out.println("opening ExcelDocument");
    }

    @Override
    public void close() {
        System.out.println("closing ExcelDocument");
    }
}
