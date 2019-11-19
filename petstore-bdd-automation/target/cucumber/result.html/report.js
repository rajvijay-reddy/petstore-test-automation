$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("file:src/test/resources/features/petstore.feature");
formatter.feature({
  "name": "Pet Store API testcases",
  "description": "",
  "keyword": "Feature"
});
formatter.background({
  "name": "Pet Store api url",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "pet-store api url",
  "keyword": "Given "
});
formatter.match({
  "location": "CucumberSteps.petStoreApiUrl()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Cleanup - Delete the pet before creating",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "I do delete on resource \"pet/10\"",
  "keyword": "When "
});
formatter.match({
  "location": "CucumberSteps.getResource(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the status code is 200",
  "keyword": "Then "
});
formatter.match({
  "location": "CucumberSteps.verifyStatusCode(int)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the pet is deleted by doing get on resource \"pet/10\" and verifying response body content as \"Pet not found\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyDeleteResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.background({
  "name": "Pet Store api url",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "pet-store api url",
  "keyword": "Given "
});
formatter.match({
  "location": "CucumberSteps.petStoreApiUrl()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Create a new pet",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "I do post on resource \"pet\"",
  "keyword": "When "
});
formatter.match({
  "location": "CucumberSteps.getResource(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the status code is 200",
  "keyword": "Then "
});
formatter.match({
  "location": "CucumberSteps.verifyStatusCode(int)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse content-type is \"application/json\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseContentTType(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"id\" as \"10\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"name\" as \"Buddy\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"categoryName\" as \"TestBreed\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"photoUrls\" as \"http://photourl.com\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"tagName\" as \"TestTag\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"status\" as \"available\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.background({
  "name": "Pet Store api url",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "pet-store api url",
  "keyword": "Given "
});
formatter.match({
  "location": "CucumberSteps.petStoreApiUrl()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Get the newly created pet",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "I do get on resource \"pet/10\"",
  "keyword": "When "
});
formatter.match({
  "location": "CucumberSteps.getResource(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the status code is 200",
  "keyword": "Then "
});
formatter.match({
  "location": "CucumberSteps.verifyStatusCode(int)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse content-type is \"application/json\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseContentTType(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"name\" as \"Buddy\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"categoryName\" as \"TestBreed\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"photoUrls\" as \"http://photourl.com\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"tagName\" as \"TestTag\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"status\" as \"available\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.background({
  "name": "Pet Store api url",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "pet-store api url",
  "keyword": "Given "
});
formatter.match({
  "location": "CucumberSteps.petStoreApiUrl()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Update pet name for the newly created pet",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "I do put on resource \"pet\"",
  "keyword": "When "
});
formatter.match({
  "location": "CucumberSteps.getResource(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the status code is 200",
  "keyword": "Then "
});
formatter.match({
  "location": "CucumberSteps.verifyStatusCode(int)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse content-type is \"application/json\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseContentTType(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the reponse body contains \"name\" as \"BuddyModified\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.background({
  "name": "Pet Store api url",
  "description": "",
  "keyword": "Background"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "pet-store api url",
  "keyword": "Given "
});
formatter.match({
  "location": "CucumberSteps.petStoreApiUrl()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "Delete newly created pet",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "I do delete on resource \"pet/10\"",
  "keyword": "When "
});
formatter.match({
  "location": "CucumberSteps.getResource(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the status code is 200",
  "keyword": "Then "
});
formatter.match({
  "location": "CucumberSteps.verifyStatusCode(int)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "I verify the pet is deleted by doing get on resource \"pet/10\" and verifying response body content as \"Pet not found\"",
  "keyword": "And "
});
formatter.match({
  "location": "CucumberSteps.verifyDeleteResponseBody(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
});