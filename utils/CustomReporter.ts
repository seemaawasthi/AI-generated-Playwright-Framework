import type {
    Reporter,
    FullConfig,
    Suite,
    TestCase,
    TestResult,
    FullResult
} from '@playwright/test/reporter';

class CustomReporter implements Reporter {

    onBegin(config: FullConfig, suite: Suite) {

        console.log(`Total Tests: ${suite.allTests().length}`);
    }

    onTestBegin(test: TestCase) {

        console.log(`Started: ${test.title}`);
    }

    onTestEnd(test: TestCase, result: TestResult) {

        console.log(`Test Name: ${test.title}`);
        console.log(`Status: ${result.status}`);
        console.log(`Duration: ${result.duration / 1000} seconds`);

        if (result.error) {
            console.log(`Error: ${result.error.message}`);
        }
    }

    onEnd(result: FullResult) {

        console.log(`Execution Status: ${result.status}`);
        console.log(`Total Duration: ${result.duration / 1000} seconds`);
    }
}

export default CustomReporter;