# petstore-test-automation

## Installing

git clone https://github.com/rajvijay-reddy/petstore-test-automation.git

petstore-test-automation is a maven multi modules project. 

Make sure maven is installed. 

## Running test from command line:

Two ways to do it. Either follow Method 1] or Method 2]

Method 1] In terminal 

          cd petstore-test-automation
          
          mvn clean install  # this will run all the tests
          
Method 2] In terminal 

          cd petstore-test-automation
          
          mvn clean install -DskipTests # this will skip all tests and will just build the project
          
          cd petstore-bdd-automation
          
          mvn -Dtest=com.petstore.qa.cucumber.CucumberTest test
          
          

 ## Running test from Intellij IDE:
 Import the project as Maven.

Make sure lombok is installed as the automation tests are using lombok. Follow link - https://projectlombok.org/setup/intellij for installing lombok in IntelliJ ide.

In terminal build the project using below commands:

          cd petstore-test-automation
          
          mvn clean install -DskipTests # this will skip all tests and will just build the project


          Navigate to petstore-bdd-automation and right click CucumberTest and click Run CucumberTest

