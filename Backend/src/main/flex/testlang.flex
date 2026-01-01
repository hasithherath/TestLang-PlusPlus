package com.testlang;

import java_cup.runtime.*;
import com.testlang.sym;

%%

%public
%class Lexer
%cup
%line
%column

%{
    private Symbol symbol(int type) {
      return new Symbol(type, yyline + 1, yycolumn + 1);
    }

    private Symbol symbol(int type, Object value){
      return new Symbol(type, yyline + 1, yycolumn + 1, value);
    }

    public int getLine(){
      return yyline + 1;
    }

    public int getColumn(){
      return yycolumn + 1;
    }
%}

LineTerminator = \r|\n|\r\n
WhiteSpace = {LineTerminator} | [ \t\f]
Comment = "//"[^\r\n]*

Identifier = [a-zA-Z_][a-zA-Z0-9_]*
IntegerLiteral = 0 | [1-9][0-9]*
StringLiteral = \"([^\\\"]|\\.)*\"

%%

/* Keywords */
"config"         { return symbol(sym.CONFIG); }
"base_url"       { return symbol(sym.BASE_URL); }
"header"         { return symbol(sym.HEADER); }
"let"            { return symbol(sym.LET); }
"test"           { return symbol(sym.TEST); }
"GET"            { return symbol(sym.GET); }
"POST"           { return symbol(sym.POST); }
"PUT"            { return symbol(sym.PUT); }
"DELETE"         { return symbol(sym.DELETE); }
"expect"         { return symbol(sym.EXPECT); }
"status"         { return symbol(sym.STATUS); }
"body"           { return symbol(sym.BODY); }
"contains"       { return symbol(sym.CONTAINS); }

/* Operators and delimiters */
"="              { return symbol(sym.EQUALS); }
"{"              { return symbol(sym.LBRACE); }
"}"              { return symbol(sym.RBRACE); }
";"              { return symbol(sym.SEMICOLON); }
"("              { return symbol(sym.LPAREN); }
")"              { return symbol(sym.RPAREN); }
"$"              { return symbol(sym.DOLLAR); }

/* Literals */
{IntegerLiteral}   { return symbol(sym.NUMBER, new Token(TokenType.NUMBER, yytext(), yyline, yycolumn)); }
{StringLiteral}    {
          String text = yytext();
          String value = text.substring(1, text.length() - 1); // Remove quotes
          return symbol(sym.STRING, new Token(TokenType.STRING, value, yyline, yycolumn)); }
{Identifier}       {
          String name = yytext();
          return symbol(sym.IDENTIFIER, new Token(TokenType.IDENTIFIER, name, yyline, yycolumn)); }

/* Whitespace and comments */
{WhiteSpace}       { /* skip whitespace */ }
{Comment}          { /* skip comments */ }

/* Error handling */
[^]                { throw new RuntimeException("Unexpected character: " + yytext() + " at line " + getLine()); }