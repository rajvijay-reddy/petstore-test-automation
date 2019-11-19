package com.petstore.qa.cucumber;

import java.io.IOException;
import java.util.Properties;

import com.petstore.qa.utils.*;
import io.cucumber.core.api.Scenario;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import lombok.extern.slf4j.Slf4j;
import org.assertj.core.api.SoftAssertions;
import io.restassured.RestAssured;
import io.restassured.response.Response;

@Slf4j
public class CucumberSteps {
    private Properties props = new Properties();
    private SoftAssertions softAssertions;
    private Response response = null;
    private String url;
    private String body;
    private String filesPath;
    private final String PETSTORE_TEMPLATE = "petstore.json";
    private final String PETNAME = "Buddy";
    private final String PETNAME_MODIFIED = "BuddyModified";


    String uploadPetContents(String url, String petName) throws IOException {
        String payload = FileUtils.readFile(filesPath + PETSTORE_TEMPLATE);
        payload = payload.replaceAll("\"<ID>\"", String.valueOf(Constants.PET_ID));
        payload = payload.replaceAll("<PET_NAME>", petName);
        return payload;
    }


    @Before
    public void before(Scenario scenario) {
        log.info("------------------------------");
        log.info(scenario.getName());
        log.info("------------------------------");
        ConfigUtils.getEnvironmentProperties(props);
        filesPath = props.getProperty(Constants.PETSTORE_FILE_PATH);
        softAssertions = new SoftAssertions();
    }


    @After
    public void after() {
        softAssertions.assertAll();
    }


    @Given("^pet-store api url$")
    public void petStoreApiUrl() {
        EndPointUtils.getPetStoreEndpoint();
    }


    @When("^I do (.*) on resource \"([^\"]*)\"$")
    public void getResource(String requestType, String resource) throws IOException {
        url = RestAssured.basePath + resource;
        if(requestType.contains(Constants.GET))
            response = RestApiUtils.getApiData(url);

        else if(requestType.contains(Constants.POST)) {
            String jsonPayload = uploadPetContents(url, PETNAME);
            response = RestApiUtils.postApiData(jsonPayload, url);
        }

        else if(requestType.contains(Constants.PUT)) {
            String jsonPayload = uploadPetContents(url, PETNAME_MODIFIED);
            response = RestApiUtils.putApiData(jsonPayload, url);
        }

        else if(requestType.contains(Constants.DELETE))
            response = RestApiUtils.deleteApiData(url);
    }


    @Then("^I verify the status code is (\\d+)$")
    public void verifyStatusCode(int statusCode) {
        if(response != null)
            softAssertions.assertThat(response.getStatusCode()).as("Verifying the status code").isEqualTo(statusCode);
        else
            softAssertions.assertThat(response).withFailMessage("Response is null while verifying the status code").isNotNull();
    }


    @Then("^I verify the reponse content-type is (.*)$")
    public void verifyResponseContentTType(String contentType) {
        if(response != null)
        softAssertions.assertThat(response.getContentType()).as("Verifying response content-type").contains(contentType.substring(1, contentType.length() - 1));
        else
            softAssertions.assertThat(response).withFailMessage("Response is null while verifying response content-type").isNotNull();
    }


    @Then("^I verify the reponse body contains \"([^\"]*)\" as \"([^\"]*)\"$")
    public void verifyResponseBody(String type, String contents) {
        if(response != null) {
            body = response.getBody().asString();
            softAssertions.assertThat(body).as("Verifying reponse body for " + type).contains(contents);
        }
        else
            softAssertions.assertThat(response).withFailMessage("Response is null while Verifying reponse body for " + type).isNotNull();
    }


    @And("^I verify the pet is deleted by doing get on resource \"([^\"]*)\" and verifying response body content as \"([^\"]*)\"$")
    public void verifyDeleteResponseBody(String resource, String bodyContents) {
        url = RestAssured.basePath + resource;
        response = RestApiUtils.getApiData(url);
        if(response != null) {
            body = response.getBody().asString();
            softAssertions.assertThat(body).as("Verifying pet is deleted from pet-store").contains(bodyContents);
        }
        else
            softAssertions.assertThat(response).withFailMessage("Verifying pet is deleted from pet-store").isNotNull();
    }
}
