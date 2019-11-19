package com.petstore.qa.cucumber;

import io.cucumber.junit.Cucumber;
import io.cucumber.junit.CucumberOptions;
import org.junit.runner.RunWith;

@RunWith(Cucumber.class)
@CucumberOptions(
        features={
                "src/test/resources/features/petstore.feature"
        },
        plugin = {
                "json:target/cucumber/result.json",
                "html:target/cucumber/result.html",
                "junit:target/cucumber-results.xml",
                "pretty"
        },
        tags = {"~@ignored"},
        monochrome = true,
        dryRun = false,
        glue={""}
)
public class CucumberTest {
}
