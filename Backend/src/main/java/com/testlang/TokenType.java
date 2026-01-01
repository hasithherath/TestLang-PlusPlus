package com.testlang;

public enum TokenType {

    CONFIG ,BASE_URL ,HEADER ,LET ,TEST,
    GET, POST, PUT, DELETE,
    EXPECT, STATUS, BODY, CONTAINS,

    EQUALS, LBRACE, RBRACE, SEMICOLON,
    LPAREN, RPAREN, DOLLAR,

    STRING, NUMBER, IDENTIFIER,

    EOF, // End of file
}
