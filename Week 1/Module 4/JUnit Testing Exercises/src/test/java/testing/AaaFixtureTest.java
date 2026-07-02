package testing;

import org.junit.After;
import org.junit.Before;
import org.junit.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;

//Exercise 4
public class AaaFixtureTest {

    private List<String> items;

    @Before
    public void setUp() {
        items = new ArrayList<>();
    }

    @After
    public void tearDown() {
        items.clear();
        items = null;
    }

    @Test
    public void testAdditionUsingAaa() {
        // Arrange
        int first = 10;
        int second = 15;

        // Act
        int result = first + second;

        // Assert
        assertEquals(25, result);
    }

    @Test
    public void testFixtureUsingAaa() {
        // Arrange
        String value = "JUnit";

        // Act
        items.add(value);

        // Assert
        assertNotNull(items);
        assertEquals(1, items.size());
        assertEquals("JUnit", items.get(0));
    }
}
