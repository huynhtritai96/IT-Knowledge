Got it! Here's the script from the image you provided:

```bash
#!/bin/bash
clear;clear;

# Navigate to the test directory
cd /phoenix/target/build/gNB_OAM/adapter/test

# Set Google Test Filter
GTEST_FILTER="-FmIntFtest.testOpenTimeout:*FmIntFtest.testOpenFail:*"

# Loop to run the test 1000 times
for i in {1..1000}; do
    echo "------------------------------ Iteration $i start ---------------------------------"
    ./oam_adapter_test --gtest_filter=${GTEST_FILTER}
    echo "------------------------------ Iteration $i completed ----------------------------"
done
```

This script is set up to run specific Google Test cases 1000 times, printing a message before and after each iteration. If you need further adjustments or explanations, just let me know!

