package com.petstore.qa.utils;

import io.restassured.RestAssured;

import java.util.Properties;

public class EndPointUtils {
    private static Properties props = new Properties();

    public static void getPetStoreEndpoint() {
        ConfigUtils.getEnvironmentProperties(props);
        RestAssured.baseURI = props.getProperty(Constants.PETSTORE_SERVER_HOST);
        RestAssured.basePath = props.getProperty(Constants.PETSTORE_SERVER_BASE);
    }
}
