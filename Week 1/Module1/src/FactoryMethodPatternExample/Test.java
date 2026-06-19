package FactoryMethodPatternExample;

public class Test {
    public static void main(String[] args) {
        //ExcelDocument
        DocumentFactory excelFactory = new ExcelDocumentFactory();
        Document excelDoc =  excelFactory.createDocument();
        excelDoc.open();
        excelDoc.close();

        //WordDocument
        DocumentFactory wordFactory = new WordDocumentFactory();
        Document wordDoc =  wordFactory.createDocument();
        wordDoc.open();
        wordDoc.close();

        //PdfDocument
        DocumentFactory pdfFactory = new PdfDocumentFactory();
        Document pdfDoc =  pdfFactory.createDocument();
        pdfDoc.open();
        pdfDoc.close();
    }
}
