4) Recreate .gitmodules cleanly and add the submodule

git submodule add https://github.com/huynhtritai96/setup_environment setup_environment

# 5) Commit
git add .gitmodules 
setup_environment
git commit -m "Add 
setup_environment as submodule"
git push

git submodule status
cat .gitmodules# 





