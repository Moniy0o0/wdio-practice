Feature: Demo feature

    @demo
    Scenario Outline: Run first demo feature
        Given DuckDuckGo page is opened
        When Search with <SearchItem>
        Then Click on the first Search result
        Then URL should match <ExpectedURL>

        Examples:
            | TestID     | SearchItem | ExpectedURL    |
            | DEMO_TC001 | webdriver.io     | https://webdriver.io/docs/gettingstarted  |