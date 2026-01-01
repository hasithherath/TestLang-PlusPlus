package com.testlang;

import java.util.*;

class TestFile{
    public Config config;
    public List<Variable> variables;
    public List<Test> tests;

    public TestFile(){
        this.variables = new ArrayList<>();
        this.tests = new ArrayList<>();
    }
}

class Config{
    public String baseUrl;
    public Map<String, String> headers;

    public Config(){
        this.headers = new HashMap<>();
    }

}

class Variable{
    public String name;
    public String value;

    public Variable(String name, String value){
        this.name = name;
        this.value = value;
    }
}


class Test{
    public String name;
    public List<Request> requests;
    public List<Assertion> assertions;

    public Test(String name){
        this.name = name;
        this.requests = new ArrayList<>();
        this.assertions = new ArrayList<>();
    }
}


class Request{
    public String method;   //Get , post , put , delete
    public String path;
    public Map<String, String> headers;
    public String body;

    public Request(String method, String path){
        this.method = method;
        this.path = path;
        this.headers = new HashMap<>();
    }
}


class Assertion{
    public String type; //status , body , header
    public String expected;
    public String target;
    public String operator; //equals , contains , matches

    public Assertion(String type, String operator, String expected){
        this.type = type;
        this.operator = operator;
        this.expected = expected;
    }

    public Assertion(String type, String target, String operator, String expected){
        this.type = type;
        this.target = target;
        this.operator = operator;
        this.expected = expected;
    }
}