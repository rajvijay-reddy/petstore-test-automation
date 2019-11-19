package com.petstore.qa.utils;

import org.apache.commons.io.IOUtils;

import java.io.*;
import java.nio.charset.StandardCharsets;

public class FileUtils {
    /**
     * Reading contents from file
     * @param file
     * @return
     */
    public static InputStream getInputStream(String file) {
        InputStream input = ConfigUtils.class.getClass().getResourceAsStream(file);
        if (input == null) {
            // this is how we load file within editor (eg eclipse, idea)
            input = ConfigUtils.class.getClassLoader().getResourceAsStream(file);
        }
        if (input == null) {
            try {
                input = new BufferedInputStream(new FileInputStream(file));
            } catch (FileNotFoundException e) {
            }
        }
        if (input == null) {
            throw new RuntimeException("Could not load file " + file);
        }
        return input;
    }

    /**
     * Reading contents from files
     * @param filePath
     * @return
     * @throws IOException
     */
    public static String readFile(String filePath) throws IOException {
        InputStream input = getInputStream(filePath);
        if (input == null) {
            throw new FileNotFoundException("readFilesInBytes: File " + filePath + " does not exist");
        }
        byte[] encoded = IOUtils.toByteArray(input);
        return new String(encoded, StandardCharsets.UTF_8);
    }
}
