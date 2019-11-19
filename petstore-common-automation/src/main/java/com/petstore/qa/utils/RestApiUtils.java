package com.petstore.qa.utils;

import io.restassured.response.Response;
import lombok.extern.slf4j.Slf4j;

import static io.restassured.RestAssured.given;

@Slf4j
public class RestApiUtils {

    /**
     * Rest assured for getting request from the api
     * @param url
     * @return
     */
    public static Response getApiData(String url) {
        return given().when().get(url);
    }

    /**
     * Rest assured for posting json to the api
     * @param jsonContents
     * @param url
     * @return
     */
    public static Response postApiData(String jsonContents, String url) {
        return given().contentType(Constants.CONTENT_TYPE).body(jsonContents).when().post(url);
    }

    /**
     * Rest assured for putting json api data
     * @param jsonContents
     * @param url
     * @return
     */
    public static Response putApiData(String jsonContents, String url) {
        return given().contentType(Constants.CONTENT_TYPE).body(jsonContents).when().put(url);
    }

    /**
     * Rest assured for deleting pet
     * @param url
     * @return
     */
    public static Response deleteApiData(String url) {
         return given().when().delete(url);
    }
}
