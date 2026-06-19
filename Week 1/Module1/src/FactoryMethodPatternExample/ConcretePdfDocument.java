package FactoryMethodPatternExample;

public class ConcretePdfDocument implements PdfDocument {
    @Override
    public void open() {
        System.out.println("opening PdfDocument");
    }

    @Override
    public void close() {
        System.out.println("closing PdfDocument");
    }
}
