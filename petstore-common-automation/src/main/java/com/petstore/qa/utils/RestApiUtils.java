package com.petstore.qa.utils;

import io.restassured.response.Response;
import static io.restassured.RestAssured.given;

public class RestApiUtils {

    public static Response getApiData(String url) {
            return given().when().get(url);
    }

    public static Response postApiData(String jsonContents, String url) {
             return given().contentType(Constants.CONTENT_TYPE).body(jsonContents).when().post(url);
    }

    public static Response putApiData(String jsonContents, String url) {
        return given().contentType(Constants.CONTENT_TYPE).body(jsonContents).when().put(url);
    }

    public static Response deleteApiData(String url) {
        return given().when().delete(url);
    }
}
