# NETWORK.md

# Network Analysis – CareNearby

## 1. Introduction

CareNearby is a community health and well-being website developed under Sustainable Development Goal 3 (Good Health and Well-being).

The website focuses on health facilities around Tufan Chowk, Banasthali, Kathmandu, Nepal.

The website is hosted using GitHub Pages.

**Live Website:**  
https://rawatganesh9832-stack.github.io/sdg-local-impact/

**GitHub Repository:**  
https://github.com/rawatganesh9832-stack/sdg-local-impact

## 2. HTTP Request and Response

HTTP stands for Hypertext Transfer Protocol. It allows a browser and a web server to communicate.

### A. Main Website Request

- URL: https://rawatganesh9832-stack.github.io/sdg-local-impact/
- Request Method: GET
- Expected Status Code: 200 OK

The browser sends a GET request to the server to load the website. A 200 OK response means the request was successful.

### B. JSON Data Request

- URL: https://rawatganesh9832-stack/sdg-local-impact/data.json
- Request Method: GET
- Expected Status Code: 200 OK

The JavaScript fetch() function requests the data.json file. The received JSON data is used to display information on the website.

**Note:** The actual status codes must be confirmed using the browser Network tab.

## 3. HTTP Response Headers

Response headers provide information about the content sent by the server.

The following are examples of common response headers:

| Header | Explanation |
|---|---|
| Content-Type | Identifies the type of returned content. |
| Cache-Control | Provides instructions about caching content. |
| Last-Modified | Indicates when a resource was last modified, if available. |

The actual response headers should be checked in the browser Developer Tools.

## 4. Browser Caching and Second Page Load

Browser caching stores copies of website resources to help improve loading performance.

During the first visit, the browser requests website files from the server.

During another visit, the browser may reuse cached files or check whether they have changed.

A possible response is:

**304 Not Modified**

It means the resource has not changed, so the browser can reuse its cached copy.

The actual result depends on the browser and server caching settings.

## 5. URL Structure

The live website URL is:

https://rawatganesh9832-stack.github.io/sdg-local-impact/

| URL Component | Value | Explanation |
|---|---|---|
| Scheme | https | Secure communication protocol |
| Host | rawatganesh9832-stack.github.io | Website domain |
| Path | /sdg-local-impact/ | Project website location |

HTTPS helps protect communication between the browser and the server.

## 6. DNS Lookup

DNS stands for Domain Name System.

DNS converts a domain name into an IP address so that the browser can locate the server.

For this project, the domain name is:

rawatganesh9832-stack.github.io

Command used:

```bash
nslookup rawatganesh9832-stack.github.io
```

The command displays DNS information, including the IP address returned by the DNS resolver.

**Screenshot:** Insert the actual Command Prompt output here.

## 7. Static Website vs Dynamic Website

### Static Website

A static website displays content using files such as HTML, CSS, JavaScript and JSON.

CareNearby is a static website hosted on GitHub Pages.

### Dynamic Website

A dynamic website can generate or change content based on user requests, server-side programming and database information.

For example, an online shopping website can show different
