package com.petstore.qa.utils;

import lombok.extern.slf4j.Slf4j;
import org.assertj.core.api.Assertions;

import java.io.*;
import java.util.Properties;

@Slf4j
public class ConfigUtils {
	
    public static void getEnvironmentProperties(Properties environmentProperties) {

         String environment = "config/remote.prop";
        if (environment == null || environment.isEmpty()) {
        log.info("Configuration file not specified");
            Assertions
                    .assertThat(environment)
                    .withFailMessage("Configuration file not specified")
                    .isNotNull()
                    .isNotBlank();
        }

        InputStream input = null;
        try {
            input = FileUtils.getInputStream(environment);
            environmentProperties.load(input);
        } catch (IOException ex) {
            ex.printStackTrace();
            throw new RuntimeException(ex);
        } finally {
            if (input != null) {
                try {
                    input.close();
                } catch (IOException e) {
                    e.printStackTrace();
                }
            }
        }
    }
}