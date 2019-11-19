Feature: Pet Store API testcases

  Background: Pet Store api url
    Given pet-store api url

  #Cleanup - Deleting existing pet
  #@ignored
  Scenario: Cleanup - Delete the pet before creating
     When I do delete on resource "pet/10"
      And I verify the pet is deleted by doing get on resource "pet/10" and verifying response body content as "Pet not found"

  #Create and return a new Pet
  #@ignored
  Scenario: Create a new pet
     When I do post on resource "pet"
     Then I verify the status code is 200
      And I verify the reponse content-type is "application/json"
      And I verify the reponse body contains "id" as "10"
      And I verify the reponse body contains "name" as "Buddy"
      And I verify the reponse body contains "categoryName" as "TestBreed"
      And I verify the reponse body contains "photoUrls" as "http://photourl.com"
      And I verify the reponse body contains "tagName" as "TestTag"
      And I verify the reponse body contains "status" as "available"

  #Verifying the Pet was created with the right data
  #@ignored
  Scenario: Get the newly created pet
     When I do get on resource "pet/10"
     Then I verify the status code is 200
      And I verify the reponse content-type is "application/json"
      And I verify the reponse body contains "name" as "Buddy"
      And I verify the reponse body contains "categoryName" as "TestBreed"
      And I verify the reponse body contains "photoUrls" as "http://photourl.com"
      And I verify the reponse body contains "tagName" as "TestTag"
      And I verify the reponse body contains "status" as "available"

  #Verifying Pet is updated with the updated record
  #@ignored
  Scenario: Update pet name for the newly created pet
     When I do put on resource "pet"
     Then I verify the status code is 200
      And I verify the reponse content-type is "application/json"
      And I verify the reponse body contains "name" as "BuddyModified"
      And I verify the reponse body contains "categoryName" as "TestBreed"
      And I verify the reponse body contains "photoUrls" as "http://photourl.com"
      And I verify the reponse body contains "tagName" as "TestTag"
      And I verify the reponse body contains "status" as "available"

  #Verifying pet is deleted
  #@ignored
  Scenario: Delete newly created pet
     When I do delete on resource "pet/10"
     Then I verify the status code is 200
      And I verify the pet is deleted by doing get on resource "pet/10" and verifying response body content as "Pet not found"


