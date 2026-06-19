package FactoryMethodPatternExample;

public class ConcreteWordDocument implements  WordDocument {
    @Override
    public void open() {
        System.out.println("opening WordDocument");
    }

    @Override
    public void close() {
        System.out.println("closing WordDocument");
    }
}
