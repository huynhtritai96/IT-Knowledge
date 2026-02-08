### Bash Cheat Sheet

- **Bash**: A shell program.
- **Shell Program**: An executable binary that takes and translates commands into system calls to the Operating System API.
- **Binary**: A file containing instructions for a program (i.e., a ‘program’ file), distinct from ‘text’ or ‘application’ files.
- **Operating System API**: The interface between the operating system and programs. (No need to understand in-depth for basic use).
- **Function of Bash**: Allows users to tell the computer what to do, similar to other programming languages.
- **Unique Feature of Bash**: Designed to ‘glue’ together other programs, making it distinct from some other languages.

### Other Shells

- **sh**
- **ash**
- **dash**
- **ksh**
- **tcsh**
- **zsh**
- **tclsh**

![image](https://github.com/user-attachments/assets/1648f3a0-7855-49e6-8727-6102b676a2db)

Sure, I will categorize and group the commands for you, keeping all examples and data intact.

### Table of Contents
- [File and Directory Management](#file-and-directory-management)
  - [mkdir](#mkdir)
  - [pwd](#pwd)
  - [cd](#cd)
  - [mv](#mv)
  - [ls](#ls)
  - [cp](#cp)
  - [touch](#touch)
  - [rm](#rm)
  - [ln](#ln)
  - [stat](#stat)
  - [truncate](#truncate)
- [File Content Management](#file-content-management)
  - [cat](#cat)
  - [tac](#tac)
  - [xxd](#xxd)
  - [grep](#grep)
  - [awk](#awk)
  - [sed](#sed)
  - [head](#head)
  - [tail](#tail)
  - [less](#less)
  - [more](#more)
- [System Information](#system-information)
  - [uname](#uname)
  - [top](#top)
  - [df](#df)
  - [du](#du)
  - [env](#env)
  - [id](#id)
  - [uptime](#uptime)
  - [pmap](#pmap)
  - [users](#users)
  - [groups](#groups)
  - [whoami](#whoami)
  - [who](#who)
  - [date](#date)
  - [arch](#arch)
  - [realpath](#realpath)
- [Permissions Management](#permissions-management)
  - [chmod](#chmod)
  - [chown](#chown)
  - [chgrp](#chgrp)
  - [setfacl and getfacl](#setfacl-and-getfacl)
- [Text Processing](#text-processing)
  - [wc](#wc)
  - [cut](#cut)
  - [sort](#sort)
  - [uniq](#uniq)
  - [split](#split)
  - [tr](#tr)
  - [fmt](#fmt)
  - [expand](#expand)
  - [unexpand](#unexpand)
  - [tee](#tee)
  - [nl](#nl)
  - [comm](#comm)
- [Networking](#networking)
  - [netcat](#netcat)
  - [traceroute](#traceroute)
- [System Control](#system-control)
  - [systemctl](#systemctl)
  - [kill](#kill)
  - [taskset](#taskset)
  - [nice](#nice)
  - [nohup](#nohup)
- [Checksum and Hashing](#checksum-and-hashing)
  - [md5sum](#md5sum)
  - [sha256sum](#sha256sum)
- [Miscellaneous](#miscellaneous)
  - [test](#test)
  - [base32](#base32)
  - [mkfifo](#mkfifo)
  - [mknod](#mknod)
  - [install](#install)
  - [sync](#sync)
  - [shuf](#shuf)
  - [dd](#dd)
  - [chroot](#chroot)
  - [mktemp](#mktemp)
  - [rmdir](#rmdir)
  - [shred](#shred)

---

### File and Directory Management

#### [mkdir](#mkdir)
##### Concept: mkdir command creates directories.
###### Real combat:
- Type: "mkdir abc" (create a directory called abc)    
- Type: "mkdir abc bca afb" (create multiple directories)    
- Type: "mkdir -p /home/kali/test/abc" (create a directory called abc; if the parent folder does not exist, it will be created first)    
###### Common options:
- -m, --mode=MODE: set file mode (as in chmod), not a=rwx - umask    
- -p, --parents: no error if folder existing, make parent directories as needed, with their file modes unaffected by any -m option    
- -v, --verbose: print a message for each created directory    

### Summary of Permissions for a Folder

- **Read (r)**: Allows the user to list the contents of the directory with commands like `ls`.
- **Write (w)**: Allows the user to create, delete, or rename files within the directory.
- **Execute (x)**: Allows the user to enter the directory and access files and subdirectories within it.

#### [pwd](#pwd)
##### Concept: pwd stands for Print Working Directory
###### Real combat:
- Type: "pwd" (show current directory)    
- Type: "pwd -L" (prints the logical path: default)    
- Type: "pwd -P" (prints the physical path)    
###### Common options:
- -L, --logical: use PWD from environment, even if it contains symlinks    
- -P, --physical: avoid all symlinks
###### Common options:
- **-L, --logical:** Use PWD from the environment, even if it contains symlinks
  - **Example:**
    ```
    $ cd /tmp
    $ ln -s /home/user/mydir symlinkdir
    $ cd symlinkdir
    $ pwd -L
    /tmp/symlinkdir
    ```
    This shows the logical path, including the symlink.

- **-P, --physical:** Avoid all symlinks
  - **Example:**
    ```
    $ cd /tmp/symlinkdir
    $ pwd -P
    /home/user/mydir
    ```
    This resolves the symlink and shows the actual physical path.   

#### [cd](#cd)
##### Concept: cd command changes the directory
###### Real combat:
- Type: "cd /home/kali/Desktops" (go to Desktops folder)    

#### [mv](#mv)
##### Concept: mv command is used to move files/directories or rename files/directories
###### Real combat:
- Type: "move abc.txt cba.txt" (for rename)    
- Type: "move cba.txt /home/kali" (move to another location)    
###### Common options:
- -f, --force: do not prompt before overwriting    
- -i, --interactive: prompt before overwrite    
- -n, --no-clobber: do not overwrite an existing file

###### Summary mov a folder

- **Move into folder:** "`mv mydir /path/to/destination/`"
- **Move into folder and rename:** "`mv mydir /path/to/destination/newname`"
- **Move into an existing folder (overwrite):** "`mv -f mydir /path/to/destination/`"
- **Move into an existing folder (no clobber):** "`mv -n mydir /path/to/destination/`"
- **Move into an existing folder (interactive):** "`mv -i mydir /path/to/destination/`"

#### [ls](#ls)
##### Concept: ls command lists all files/folders in the current directory
###### Real combat:
- Type: "ls" (show file/folder at current directory)    
- Type: "ls /home/kali" (show file/folder at /home/kali directory)    
- Type: "ls -la" (show all hidden files)    
- Type: "ls -lh" (show file/folder sizes in human-readable format)    
###### Common options:
- -a, --all: do not ignore entries starting with .    
- --block-size=SIZE: with -l, scale sizes by SIZE when printing them; e.g., '--block-size=M'; see SIZE format below    
- -c: sort by ctime, newest first    
- -t: sort by time, newest first; see --time    
- -d, --directory: list directories themselves, not their contents    

#### [cp](#cp)
##### Concept: cp command is used for copying files/directories
###### Real combat:
- Type: "cp abc.txt /home/kali/" (copy abc.txt file to /home/kali)    
- Type: "cp file.txt /home/kali/renamedfile.txt" (copy file abc to /home/kali and rename)
- Type: "cp -f file.txt existingfile.txt" (copy file abc into an Existing File)

NOTE: only /home/kali/ is existing
- Type: "cp -r ./abc /home/kali/" (copy folder abc to /home/kali)
- Type: "cp -r ./abc /home/kali/renamedfolder/" (copy folder abc to /home/kali and name that folder)
- Type: "cp -r ./abc /home/kali/abc/" (copy folder abc into an existing directory(without renaming))

###### Common options:
- -R, -r, --recursive: copy directories recursively    
- -f, --force: if an existing destination file cannot be opened, remove it and try again    

#### [touch](#touch)
##### Concept: touch command is used to create empty files
###### Real combat:
- Type: "touch file{1..10}.txt" (create files file1.txt to file10.txt)
- Type: "touch -t 202407211230 file.txt" (Creates an empty file named file.txt or updates its timestamp to July 21, 2024, at 12:30 PM.)  
###### Common options:
- -a, --time=atime : Changes only the access time of the file.
- -m, --time=mtime : Changes only the modification time of the file.
- -c, --no-create : Do not create any files. Only update the timestamps of existing files.

#### [rm](#rm)
##### Concept: rm stands for remove. It removes files/directories
###### Real combat:
- Type: "rm abc.txt" (remove file abc.txt)    
- Type: "rm -rf *.txt" (remove all txt files)  
- Type: "rm -rf ./abc" (remove abc folder)    
###### Common options:
- -r, -R, --recursive: remove directories and their contents recursively  
- -f, --force: ignore nonexistent files and arguments, never prompt   
- -i: prompt before every removal 
- -d, --dir: remove empty directories 
- -v, --verbose: explain what is being done   

#### [ln](#ln)
##### Concept: ln command creates links between files
###### Real combat:
- Type: "ln -s source.txt destination.txt" (soft link source.txt file to destination.txt; If one of the two changes both files change)     
- Type: "ln source.txt ./abc" (hard link a file to folder, source.txt will be copied to the abc directory, if source is removed destination file still works normally)              
###### Common options:
- -f, --force: remove existing destination files            
- -i, --interactive: prompt whether to remove destinations        
- -P, --physical: make hard links directly to symbolic links      
- -s, --symbolic: make symbolic links instead of hard links       
- -t, --target-directory=DIRECTORY: specify the DIRECTORY in which to create the links        
- -T, --no-target-directory: treat LINK_NAME as a normal file always      
- -v, --verbose: print name of each linked file       

Here's the updated table with additional features for checking inodes and symbolic links:

### **Hard Links vs. Soft Links (Symbolic Links)**

| Feature                      | Hard Link                              | Symbolic Link (Soft Link)                     |
|------------------------------|----------------------------------------|----------------------------------------------|
| **Definition**               | Additional directory entry for a file, pointing to the same inode | Special file containing a path to another file or directory |
| **Points to**                | Inode                                  | File path                                    |
| **Inode Number**             | Same as original file                  | Different from original file                 |
| **Cross Filesystem**         | No                                     | Yes                                          |
| **Linking Directories**      | No (except by superuser)               | Yes                                          |
| **File Deletion**            | File data remains if any hard link exists | File data lost if target is deleted          |
| **Link Creation Command**    | `ln file1.txt file2.txt`               | `ln -s file1.txt link_to_file1.txt`         |
| **Inode Sharing**            | All hard links share the same inode    | Different inode for each symbolic link       |
| **Path Reference**           | Does not use file path references      | Uses file path references                    |
| **Visibility of Changes**    | Changes are visible across all hard links | Changes are visible if the link is valid     |
| **Broken Links**             | No (unless all hard links are deleted) | Yes, if the target file is removed or moved  |
| **Permission Changes**       | Changes affect all links to the inode | Changes affect the target file               |
| **How to Check**             | `ls -i file1.txt file2.txt`            | `ls -l link_to_file1.txt`                    |
| **Check Inodes Example**     | `ls -i file1.txt file2.txt`            | `ls -i file1.txt link_to_file1.txt` (will show different inode) |
| **Check Symbolic Link**      | Not applicable                         | `ls -l link_to_file1.txt`                    |
| **Check Symbolic Link Output** | Not applicable                         | `lrwxrwxrwx 1 user group 11 Jul 21 12:00 link_to_file1.txt -> file1.txt` |

### **Examples and Outputs**

#### **1. Hard Links**

**Setup:**

1. **Create a file:**
   ```bash
   echo "This is the original file" > file1.txt
   ```

2. **Create a hard link:**
   ```bash
   ln file1.txt file2.txt
   ```

**Check Inodes:**
```bash
ls -i file1.txt file2.txt
```

**Expected Output:**
```plaintext
1234567 file1.txt
1234567 file2.txt
```

- Both files show the same inode number (1234567), indicating they are hard links to the same file.

**Delete a Hard Link:**
```bash
rm file1.txt
```

- If `file2.txt` still exists, the data remains intact. The file's data is not lost until all hard links are deleted.

#### **2. Symbolic Links**

**Setup:**

1. **Create a file:**
   ```bash
   echo "This is the original file" > file1.txt
   ```

2. **Create a symbolic link:**
   ```bash
   ln -s file1.txt link_to_file1.txt
   ```

**Check Symbolic Link:**
```bash
ls -l link_to_file1.txt
```

**Expected Output:**
```plaintext
lrwxrwxrwx 1 user group 11 Jul 21 12:00 link_to_file1.txt -> file1.txt
```

- `lrwxrwxrwx` indicates that it is a symbolic link. `link_to_file1.txt` points to `file1.txt`.

**Delete the Target File:**
```bash
rm file1.txt
```

- The symbolic link `link_to_file1.txt` becomes a broken link. It still exists but points to a non-existent file.

This updated table provides a comprehensive overview and examples for both hard links and symbolic links, including how to check their properties and outputs.

#### [stat](#stat)
##### Concept: stat command gives information about the file and filesystem
###### Real combat:
- Type: "stat /etc/resolv.conf"   
- Type: "stat abc.txt cba.txt"    
###### Common options:
- -f, --file-system: display file system status instead of file status            
- -c  --format=FORMAT: use the specified FORMAT instead of the default; output a newline after each use of FORMAT         
- --printf=FORMAT: like --format, but interpret backslash escapes, and do not output a mandatory trailing newline; if you want a newline, include \n in FORMAT     

#### [truncate](#truncate)
##### Concept: truncate command extends or shrinks the size of the targeted file

 to a particular size
###### Real combat:
- Type: "truncate -s 0 abc.txt" (remove content of file abc.txt)       
- Type: "truncate -s +2k abc.txt" (extend the abc.txt file up to 2KB)             
###### Common options:
- -c, --no-create: do not create any files            
- -o, --io-blocks: treat SIZE as the number of IO blocks instead of bytes             
- -s, --size=SIZE: set or adjust the file size by SIZE bytes   

---

### File Content Management

#### [cat](#cat)
##### Concept: cat command displays the content of a file
###### Real combat:
- Type: "cat abc.txt" (display file abc.txt)  
- Type: "cat abc.txt cba.txt" (display two files abc.txt and cba.txt) 
###### Common options:
- -n, --number: number all output lines  

#### [tac](#tac)
##### Concept: tac command is like cat command but prints files in reverse
###### Real combat: 
- Type: "tac abc.txt"     
###### Common options:
- -b, --before: attach the separator before instead of after          
- -r, --regex: interpret the separator as a regular expression            
- -s, --separator=STRING: use STRING as the separator instead of newline          

#### [xxd](#xxd)
##### Concept: xxd command creates a hex dump of a given file or standard input
###### Real combat:
- Type: "echo 'hello' | xxd"          
- Type: "xxd -p message.txt > hexdump"            
- Type: "xxd -r -p hexdump > decryMessage.txt"           
###### Common options:
- -b: Output in PostScript continuous hex dump style. Also known as plain hex dump style                      
- -r: Reverse operation hex to text                          

#### [grep](#grep)
##### Concept:  grep command filters strings
###### Real combat:
- Type: "grep keyword path/to/file"             
- Type: "grep -c keyword path/to/file" (count matched line)                             
- Type: "grep -i keyword path/to/file" (ignore-case)               
- Type: "grep -n keyword path/to/file" (display the matched line and their line numbers)   
- Type: "grep -r 'text find' /path/to/folder" (find text in folder)                                     
###### Common options:
- -E, --extended-regexp: Interpret PATTERNS as extended regular expressions               
- -i, --ignore-case: Ignore case distinctions in patterns and input data, so that characters that differ only in case match each other                
- -c, --count: Suppress normal output; instead print a count of matching lines for each input file                
- -r, --recursive: Read all files under each directory, recursively                

#### [awk](#awk)
##### Concept: awk extracts data (extract fields from a file or from an output)           
###### Real combat:
- Type: "awk '{print $1}' abc.txt" (List first field from abc.txt file)          
- Type: "awk '/Jerry/{print}' abc.txt" (Search for a specific word)                    
- Type: "awk -F: '{print $1}' /etc/passwd" (output first field of /etc/passwd file)                                   
- Type: "echo 'Hello Tom' | awk '{$2='Adam'; print $0}'" (replace Tom by Adam and print out)                 
- Type: "awk 'length($0) > 15' abc.txt"  (filter lines in abc.txt with length more than 15 characters)                                                 
- Type: "ls -l | awk '{if($9 == 'abc.txt') print $0}'"  (filter by string abc)                                                                
###### Common options:

#### [sed](#sed)
##### Concept: sed command replaces a string in a file with a new string, finds and deletes a line, removes empty lines, removes first or n lines in a file, replaces tabs with spaces, shows defined lines from a file, substitutes within vi editor.           
###### Real combat:
- Type: "sed 's/Tam/Michael/g' abc.txt" (find in abc.txt replace Tam by Michael)            
- Type: "sed -i 's/Tam/Michael/g' abc.txt" (find in abc.txt replace Tam by Michael and modify abc.txt)                  
- Type: "sed '/Tam/d' abc.txt" (find in abc.txt delete all lines containing Tam)                  
- Type: "sed '/^$/d' abc.txt" (find in abc.txt delete empty lines)                  
- Type: "sed '1d' abc.txt" (delete first line)                  
- Type: "sed '1,2d' abc.txt" (delete first and second lines)                  
- Type: "sed 's/\t/ /g' abc.txt" (find in abc.txt replace tabs with space)            
###### Common options:
- -i: edit content in file            

---

### System Information

#### [uname](#uname)
##### Concept: uname command displays the information about the system
###### Real combat:
- Type: "uname [OPTION]"
- Type: "uname -a" (Kernel name, network node hostname, kernel release date, kernel version, machine hardware name, hardware platform, operating system)      
###### Common options:
- -s, --kernel-name: print the kernel name        
- -n, --nodename: print the network node hostname     
- -r, --kernel-release: print the kernel release      
- -v, --kernel-version: print the kernel version      
- -m, --machine: print the machine hardware name      
- -p, --processor: print the processor type (non-portable)        
- -i, --hardware-platform: print the hardware platform (non-portable)     
- -o, --operating-system: print the operating system      

#### [top](#top)
##### Concept: top command checks what programs are running in the system like task manager in Windows
###### Real combat:
- Type: "top" 

#### [df](#df)
##### Concept: df stands for disk free
###### Real combat:
- Type: "df -Th --total"  
- Type: "df -Th /dev/sda /dev/sda1"        
###### Common options:
- -a, --all: include pseudo, duplicate, inaccessible file systems     
- -T, --print-type: print file system type        
- -h, --human-readable: print sizes in powers of 1024         
- --total: elide all entries insignificant to available space, and produce a grand total     

#### [du](#du)
##### Concept: du command stands for disk usage.
###### Real combat:
- Type: "du abc.txt cba.txt" (check files)        
- Type: "du abc" (check folder)       
###### Common options:
- -a, --all: write counts for all files, not just directories     
- -c, --total: produce a grand total      
- -h, --human-readable: print sizes in human-readable format      

#### [env](#env)
##### Concept: env prints environment variables or runs a command in a modified environment
###### Real combat:
- Type: "env -i date" (run date command without providing environment variables)      
- Type: "export VARIABLE_NAME=value" (insert to env)      
- Type: "env -u VARIABLE_NAME" (remove from env)      
###### Common options:
- -i, --ignore-environment: start with an empty environment       
- -u, --unset=NAME: remove variable from the environment      

#### [id](#id)
##### Concept: id command finds user and group names and numeric ID’s (UID or group ID) of the current user or any other user in the server. This command is useful to find out:
User name and real user id.       
Find out the specific Users UID.            
Show the UID and all groups associated with a user.         
List out all the groups a user belongs to.          
Display the security context of the current user.           
###### Real combat:
- Type: "id"      
- Type: "id -u kali"  
- Type: "id -r kali"              
###### Common options:
- -g: print only the effective group id       
- -G: print all Group ID’s        
- -n: prints name instead of number       
- -r: prints real ID instead of numbers       
- -u: prints only the effective user ID       

#### [uptime](#uptime)
##### Concept: uptime command tells how long the system has been running
###### Real combat:
- Type: "uptime -p"
- Type: "uptime -s"
###### Common options:
- -p, --pretty: show uptime in pretty format      
- -s, --since: system up since, in yyyy-mm-dd HH:MM:SS format    

#### [pmap](#pmap)
##### Concept: pmap command displays the memory map of a process or a set of processes. Provides details about the memory usage of a process, including the addresses, permissions, and sizes of memory regions. 
###### Real combat:
- Type: "pmap [options] [pid]"
###### Common options:
- -x, --extended: Show the extended format                

#### [users](#users)
##### Concept: users command shows the user names of users currently logged in to the current host. It will display who is currently logged in according to FILE
###### Real combat:
- Type: "users /var/run/utmp" (utmp stands for "user")                   
- Type: "users /var/log/wtmp" (wtmp stands

 for "who")             
- Type: "users /var/log/btmp" (btmp stands for "bad")               
###### Common options:

#### [groups](#groups)
##### Concept: groups command displays group memberships of a user
###### Real combat:
- Type: "groups" (display groups of the current user)         
- Type: "groups kali" (display groups of kali user)        
###### Common options:

#### [whoami](#whoami)
##### Concept: whoami command displays the name of the current user logged in
###### Real combat:
- Type: "whoami"      
- Type: "sudo -u kali whoami" (login with kali user and check whoami)     

#### [who](#who)
##### Concept: who command finds out:
Time of last system boot.       
Current run level of the system.        
List of logged-in users and more (how many users logged into your system).       
###### Real combat:
- Type: "who"   
- Type: "who -a" (display all details of currently logged-in users)          
- Type: "who -u" (show list of users logged into the system)     
###### Common options:
- -a, --all: same as -b -d --login -p -r -t -T -u         
- -b, --boot: time of last system boot        
- -d, --dead: print dead processes        
- -p, --process: print active processes spawned by init    
- -t, --time: print last system clock change           
- -u, --users: list users logged in            

#### [date](#date)
##### Concept: date command displays the system date and time
###### Real combat:
- Type: "date"        
- Type: "date --date='2/02/2010'"     
- Type: "date --date='2 years ago'"       
- Type: "date --date='yesterday'"   
- Type: "date --date='1 year'"        
- Type: "date +%D %T"       
- Type: "date +%Y-%m-%d"     
- Type: "date +%Y-%m-%d %H:%M:%S"    
###### Common options:
- -d, --date=STRING: display time described by STRING, not 'now'      
- -u, --utc, --universal: print or set Coordinated Universal Time (UTC)       

#### [arch](#arch)
##### Concept: arch command prints the computer architecture. It prints things such as “i386, i486, i586, alpha, arm, m68k, mips, sparc, x86_64, etc. (it looks like uname command with -m option)
###### Real combat:
- Type: "arch" = "uname -m"       

#### [realpath](#realpath)
##### Concept: realpath command finds the canonicalized absolute pathname for a given command or file
###### Real combat:
"realpath [OPTION]... FILE..."
###### Common options:
- -e, --canonicalize-existing: all components of the path must exist      
- -m, --canonicalize-missing: no path components need exist or be a directory         
- -L, --logical: resolve '..' components before symlinks      
- --relative-to=DIR: print the resolved path relative to DIR      
- --relative-base=DIR: print absolute paths unless paths below DIR        
- -s, --strip, --no-symlinks: don't expand symlinks       
- -z, --zero: end each output line with NUL, not newline      

---

### Permissions Management

#### [chmod](#chmod)
##### Concept: chmod command changes the access mode of a file (read(r) write(w) execute(x))
###### Real combat:
- Type: "chmod u+rwx program" (read, write and execute permissions to the user owner of program)  
- Type: "chmod go-w program" (remove write permission for the group and others)   
- Type: "chmod u+rw,go+r program" (read and write for Owner, and Read-only for the group and other)   
- Type: "chmod 674 program" (add rw for Owner, rwx for Group, and r for Other)    
###### Explain: first number for Owner, second number for Group and third number for Other
###### Common options:
- -R, --recursive: change files and directories recursively   
- -f, --silent, --quiet: suppress most error messages 
- -v, --verbose: output a diagnostic for every file processed 
- -c, --changes: like verbose but report only when a change is made   

#### [chown](#chown)
##### Concept: chown command changes the file Owner or group
###### Real combat:
- Type: "chown michael abc.txt" (change file Owner of abc.txt file from another user to michael user) 
- Type: "chown :group1 abc.txt" (the group1 group is assigned as the group of abc.txt)    
- Type: "chown michael:group1 file1.txt" (change both owner and group)    
###### Common options:
- -R, --recursive: change files and directories recursively   
- -f, --silent, --quiet: suppress most error messages 
- -v, --verbose: output a diagnostic for every file processed 
- -c, --changes: like verbose but report only when a change is made   

#### [chgrp](#chgrp)
##### Concept: chgrp command changes the group ownership of a file or directory
###### Real combat:
- Type: "chgrp michael abc.txt" (change abc.txt from another group to michael group)  
- Type: "chgrp -R michael ./abc" (change group of abc folder and all items inside this folder to michael group)   
###### Common options:
- -R, --recursive: operate on files and directories recursively   
- -f, --silent, --quiet: suppress most error messages 
- -v, --verbose: output a diagnostic for every file processed 
- -c, --changes: like verbose but report only when a change is made   
- --dereference: affect the referent of each symbolic link (this is the default), rather than the symbolic link itself    
- -h, --no-dereference: affect symbolic links instead of any referenced file (useful only on systems that can change the ownership of a symlink)  

#### [setfacl and getfacl](#setfacl-and-getfacl)
##### Concept: setfacl and getfacl provide an additional, more flexible permission mechanism for the file system. It's designed to assist with UNIX file permission. ACL (Access Control List) allows you to give permissions for any user or group to any disc resource.
###### Real combat:
- Type: "setfacl -m u:kali:rwx /path/to/file" (add read, write, execute for user kali)                         
- Type: "setfacl -m g:groupkali:rx /path/to/file" (add read, execute for group kali)                        
- Type: "setfacl -dm 'entry' /path/to/dir" (allow all files or directories to inherit ACL)                               
- Type: "setfacl -Rm 'entry' /path/to/dir" (recursive inherit ACL)                                             
- Type: "setfacl -b /path/to/file" (remove all entries)                                            
- Type: "getfacl /path/to/file" (get ACL)                                                       
###### Common options:
- -b, --remove-all: Remove all extended ACL entries. The base ACL entries of the owner, group, and others are retained             
- -d, --default: All operations apply to the Default ACL. Regular ACL entries in the input set are promoted to Default ACL entries. Default ACL entries in the input set are discarded        
- -R, --recursive: Apply operations to all files and directories recursively          

---

### Text Processing

#### [wc](#wc)
##### Concept: wc stands for word count. It is mainly used for counting purposes
###### Real combat:
- Type: "echo 'hello guys' | wc "       
- Type: "wc abc.txt"      
- Type: "wc -w abc.txt"           
- Type: "wc -l abc.txt"      
- Type: "wc -l abc.txt cba.txt"        
###### Common options:
- -c, --bytes: print the byte counts          
- -m, --chars: print the character counts     
- -l, --lines: print the newline counts       
- -w, --words: print the word counts   

#### [cut](#cut)
##### Concept: cut command filters text
###### Real combat:
- Type: "cut -c1 abc.txt" (get first character of each line)      
- Type: "cut -c1,3,5 abc.txt" (get characters at first, third, fifth of each line)         
- Type: "cut -c1-5 abc.txt" (get first to fifth characters of each line)     
- Type: "cut -d: -f5 abc.txt"  (select field number five)             
###### Common options:
- -c, --characters=LIST: select only these characters             
- -d, --delimiter=DELIM: use DELIM instead of TAB for field delimiter        

#### [sort](#sort)
##### Concept: sort sorts in alphabetical order
###### Real combat:
- Type: "sort -r abc.txt" (sort with reverse)  
- Type: "sort -k2 abc.txt" (sort by field number two)               
###### Common options:
- -r, --reverse: reverse the result of comparisons
- -k, --key=KEYDEF:

 sort via a key; KEYDEF gives location and type                

#### [uniq](#uniq)
##### Concept: uniq filters out repeated or duplicate lines
###### Real combat:
- Type: "cat abc.txt | sort | uniq -c"  (print number display of each line)
- Type: "cat abc.txt | sort | uniq -d"  (only print duplicate lines)             
###### Common options:
- -c, --count: prefix lines by the number of occurrences              
- -d, --repeated: only print duplicate lines, one for each group              

#### [split](#split)
##### Concept: split command separates a file into many files
###### Real combat:
- Type: "split -l 10 file.txt separate" (split file.txt into 10 lines to separateaa, separateab, separateac, ...)                   
###### Common options:
- -l, --lines=NUMBER: put NUMBER lines/records per output file        

#### [tr](#tr)
##### Concept: tr command translates or deletes characters. It supports a range of transformations including uppercase to lowercase, squeezing repeating characters, deleting specific characters, and basic find and replace. It can be used with UNIX pipes to support more complex translation. tr stands for translate
###### Real combat:
- Type: "cat abc.txt | tr 'a' 'A'" (replace a character to A)                            
- Type: "cat abc.txt | tr [a-z] [A-Z]" or "cat abc.txt | tr [:lower:] [:upper:]" (convert lower case characters to upper case)            
- Type: "echo 'Welcome    To    GeeksforGeeks' | tr -s ' '" (replace each sequence of a repeated space)                   
- Type: "echo 'Welcome To GeeksforGeeks' | tr -d 'W'" (delete W character) 
- Type: "echo 'my ID is 73535' | tr -cd [:digit:]" (remove all characters except digits)                                 
###### Common options:
- -c, -C, --complement: use the complement of ARRAY1              
- -d, --delete: delete characters in ARRAY1, do not translate         
- -s, --squeeze-repeats: replace each sequence of a repeated character that is listed in the last specified ARRAY, with a single occurrence of that character             

#### [fmt](#fmt)
##### Concept: fmt command simplifies and optimizes text files. It works as a formatter for text files.
###### Real combat:
" Type: "fmt [-WIDTH] [OPTION]... [FILE]..."            
###### Common options:
- -t, --tagged-paragraph: indentation of the first line different from the second         
- -s, --split-only: split long lines, but do not refill               
- -u, --uniform-spacing: one space between words, two after sentences 

#### [expand](#expand)
##### Concept: expand command converts tabs into spaces in a file and when no file is specified it reads from standard input 
###### Real combat:
- Type: "expand kt.txt > dv.txt"
###### Common options:
- -i, --initial: do not convert tabs after non-blanks             
- -t, --tabs=N: have tabs N characters apart, not 8           
- -t, --tabs=LIST: use a comma-separated list of tab positions. The last specified position can be prefixed with '/' to specify a tab size to use after the last explicitly specified tab stop. Also, a prefix of '+' can be used to align remaining tab stops relative to the last specified tab stop instead of the first column                

#### [unexpand](#unexpand)
##### Concept: unexpand command converts blanks in each FILE to tabs, writing to standard output
###### Real combat:
- "unexpand [OPTION]... [FILE]..."            
###### Common options:
- -a, --all: convert all blanks, instead of just initial blanks           
- --first-only: convert only leading sequences of blanks (overrides -a)           
- -t, --tabs=N: have tabs N characters apart instead of 8 (enables -a)        

#### [tee](#tee)
##### Concept: tee command reads the standard input and writes it to both the standard output and one or more files
###### Real combat:
- Type: "./my-program | tee -a mylog.log"                 
- Type: "wc -l file1.txt | tee -a file2.txt"        
###### Common options:
- -a, --append: append to the given FILEs, do not overwrite               
- -i, --ignore-interrupts: ignore interrupt signals           

#### [nl](#nl)
##### Concept: nl stands for numbering lines, accepting input either from a file or from STDIN. It copies each specified file to STDOUT, with line numbers appended before the lines.
###### Real combat:
- Type: "cat abc.txt | nl"            
- Type: "nl -b a abc.txt"
###### Common options:
- -b, --body-numbering=STYLE: use STYLE for numbering body lines          
- -d, --section-delimiter=CC: use CC for logical page delimiters      
- -f, --footer-numbering=STYLE: use STYLE for numbering footer lines          
- -h, --header-numbering=STYLE: use STYLE for numbering header lines           
- -n, --number-format=FORMAT: insert line numbers according to FORMAT       
- STYLE is one of:            
  - a: number all lines         
  - t: number only nonempty lines           
  - n: number no lines              
  - pBRE: number only lines that contain a match for the basic regular expression, BRE         
- FORMAT is one of:           
  - ln: left justified, no leading zeros         
  - rn: right justified, no leading zeros            
  - rz: right justified, leading zeros                   

#### [comm](#comm)
##### Concept: comm compares two sorted files line by line and writes to standard output; the lines that are common and the lines that are unique 
###### Real combat:
###### Common options:
- -1: suppress column 1 (lines unique to FILE1)           
- -2: suppress column 2 (lines unique to FILE2)           
- -3: suppress column 3 (lines that appear in both files)         
- --check-order: check that the input is correctly sorted, even if all input lines are pairable           
- --nocheck-order: do not check that the input is correctly sorted            
- --output-delimiter=STR: separate columns with STR           
- --total: output a summary       
- -z, --zero-terminated: line delimiter is NUL, not newline  

---

### Networking

#### [netcat](#netcat)
##### Concept: netcat command reads and writes data over a network connection.
###### Real combat:
- In pc receiver type: "netcat -l 1234 > bigfile.txt" 
- In pc sender type: "cat bigfilesender.txt | netcat 192.168.0.10 1234 -q 0"  
###### Common options: 
- -l: listen after this option is port number 
- -c string:  specify shell commands to exec after connect    
- -e filename: specify filename to exec after connect 
- -q seconds: after EOF on stdin, wait the specified number of seconds and then quit. If seconds is negative, wait forever    

#### [traceroute](#traceroute)
##### Concept: traceroute command is a network diagnostic tool used to display the route and measure the transit delays of packets across an Internet Protocol (IP) network.
###### Real combat:
- Type: "traceroute google.com"             

---

### System Control

#### [systemctl](#systemctl)
##### Concept: systemctl command is a tool to control system services
###### Real combat:
- Type: "systemctl start|stop|status servicename.service"
- Type: "systemctl list-units --all" (list all services in Linux)            
- Type: "systemctl reboot"
- Type: "systemctl poweroff"
- Type: "systemctl halt"

#### [kill](#kill)
##### Concept: kill process
###### Real combat:
- Type: "kill -l"  (list all signal names)                      
- Type: "kill PID"  (kill with process id)                       
- Type: "kill -1 PID"  (restart)                          
- Type: "kill -2 PID"  (like Ctrl + c)                       
- Type: "kill -9 PID"  (forcefully kill the process)                                  
- Type: "kill -15 PID"  (kill a process gracefully)                                                 
- Type: "killall processname"  (kill with process name)                                    
- Type: "pkill processname"  (kill with process name)                                      
###### Common options:
- -l, --list: List signal names

#### [taskset](#taskset)
##### Concept: taskset command sets the number of CPUs to execute the task pid          
###### Real combat:
- "taskset [options] mask command [argument...]"          
- "taskset [options] -p [mask] pid"
- Type: "taskset -p 734967" (check CPU to allow execution of the program with pid 734967)
- Output: pid 734967's current affinity mask: 3f (3f = 3 f = 0011 1111 = allow cpu 0,1,2,3,4,5) (1f = 1 f = 0001 1111 = allow cpu 0,1,2,3,4)          
- Type: "taskset -cp 0,2 734967" (assign CPU 0 and CPU 2 for task with pid

 734967)        
- Type: "taskset -cp 0-2 734967" (assign CPU 0,1,2 for task with pid 734967)          
###### Common options:
- -a, --all-tasks: Set or retrieve the CPU affinity of all the tasks (threads) for a given PID.
- -c, --cpu-list: Interpret mask as numerical list of processors instead of a bitmask. Numbers are separated by commas and may include ranges. For example: 0,5,8-11.
- -p, --pid: Operate on an existing PID and do not launch a new task.

#### [nice](#nice)
##### Concept: nice command is typically used to launch processes with lower or higher priority, affecting their scheduling in the system. It can be set at 40 different levels
-20 (highest priority) to 19 (lowest priority)
###### Real combat:
- Type: "nice -n -15 top" (set the top command to nice level -15)             
- Type: "renice -n 12 PID" (modify process priority of top command to 12)             

#### [nohup](#nohup)
##### Concept: nohup command prevents the process from receiving this signal upon closing or exiting the terminal/shell
###### Real combat:
- Type: "nohup ./myprogram arg1 arg2" (no exit terminal and open new terminal type "ps -a" now process of myprogram still working)        
- Type: "nohup bash geekfile.sh > output.txt" (runs the command in the foreground and redirects the command output to the output.txt)             
- Type: "nohup bash geekfile.sh &" (run a command in the background, type "fg" back to foreground)                
- Type: "nohup bash -c 'cal && ls'" (run multiple commands)           

---

### Checksum and Hashing

#### [md5sum](#md5sum)
##### Concept: The MD5 is one of the Message Digest algorithms that generates hash value to create checksum for the message
###### Real combat:
- Copy provided hash (from website) to a file called "hashcheck.txt"        
- Type: "md5sum download.iso | awk '{print $1}' > hashduplecheck.txt"     
- Type: "cmp hashcheck.txt hashduplecheck.txt"    
###### Explain: Assuming the file is downloaded with the name download.iso. Using awk for only printing hash because the output of md5sum looks like (34d093385ec1abebd01e047159704bd7   download.iso)
###### Common options:
- -b, --binary: read in binary mode   
- -c, --check: read checksums from the FILEs and check them   

#### [sha256sum](#sha256sum)
##### Concept: sha256sum command computes and checks a SHA256 encrypted message digest          
###### Real combat:
- Type: "sha256sum download.iso"          
###### Common options:
- -b, --binary: read in binary mode           
- -c, --check: read checksums from the FILEs and check them           
- -t, --text: read in text mode (default)             

---

### Miscellaneous

#### [test](#test)
##### Concept: test command tests the validity of a command. It checks whether the command/expression is true or false (returns 0 as a successful, 1 is failed (check "echo $?))
###### Real combat:
- "test [expression]" (test "variable1' operator 'variable2")                 
- Type: "test 20 -eq 1"
###### Common options:
- Flags for files and directories:        
  - -e FILE: FILE exists            
  - -d FILE: FILE exists and is a directory         
  - -f FILE: FILE exists and is a regular file          
  - -r FILE: FILE exists and the user has read access           
  - -s FILE: FILE exists and has a size greater than zero           
  - -w FILE: FILE exists and the user has write access     
  - FILE1 -ef FILE2: FILE1 and FILE2 have the same device and inode numbers         
  - FILE1 -nt FILE2: FILE1 is newer (modification date) than FILE2          
  - FILE1 -ot FILE2: FILE1 is older than FILE2                       
- Flags for  text strings:            
  - STRING1 = STRING2: the strings are equal            
  - STRING1 != STRING2: the strings are not equal  
  - -n STRING: the length of STRING is nonzero          
  - -z STRING: the length of STRING is zero   
- Flags for comparison of numbers:                
  - INTEGER1 -eq INTEGER2: INTEGER1 is equal to INTEGER2            
  - INTEGER1 -ge INTEGER2: INTEGER1 is greater than or equal to INTEGER2            
  - INTEGER1 -gt INTEGER2: INTEGER1 is greater than INTEGER2            
  - INTEGER1 -le INTEGER2: INTEGER1 is less than or equal to INTEGER2           
  - INTEGER1 -lt INTEGER2: INTEGER1 is less than INTEGER2           
  - INTEGER1 -ne INTEGER2: INTEGER1 is not equal to INTEGER2        
- Conditional flags:      
  - EXPRESSION1 -a EXPRESSION2: both EXPRESSION1 and EXPRESSION2 are true           
  - EXPRESSION1 -o EXPRESSION2: either EXPRESSION1 or EXPRESSION2 is true           
  - ! EXPRESSION: EXPRESSION is false           

#### [base32](#base32)
##### Concept: base32 command encodes or decodes FILE, or standard input, to standard output
###### Real combat:
- Type: "echo 'hello' | base32" (encode "hello")    
- Type: "echo 'NBSWY3DPBI======' | base32 -d" (decode)     

#### [mkfifo](#mkfifo)
##### Concept: mkfifo command creates FIFO special files specified by the File parameter, in the order specified

#### [mknod](#mknod)
##### Concept: mknod command makes a directory entry and corresponding i-node for a special file
###### Common options:
- b: indicates the special file is a block-oriented device (disk, diskette, or tape)      
- c: indicates the special file is a character-oriented device (other devices)        
- p: creates FIFOs (named pipelines)          

#### [install](#install)
##### Concept: install command copies files and sets attributes. It is used to copy files to a destination of the user’s choice. If the user wants to download and install a ready-to-use package on a GNU/Linux system then he should use apt-get, apt, yum, etc depending on their distribution (this command is often used in makefile)
###### Real combat:
- Type: "install abc.txt cba.txt /home/kali" (copy abc.txt and cba.txt to /home/kali)     
###### Common options:
- --backup[=CONTROL]: make a backup of each existing destination file         
- -b: like --backup but does not accept an argument           
- -c: (ignored)
- -C, --compare: compare the content of source and destination files, and if no change to content, ownership, and permissions, do not modify the destination at all           
- -d, --directory: treat all arguments as directory names; create all components of the specified directories             
- -D: create all leading components of DEST except the last, or all components of --target-directory, then copy SOURCE to DEST            
- -g, --group=GROUP: set group ownership, instead of process' current group           
- -m, --mode=MODE: set permission mode (as in chmod), instead of rwxr-xr-x            
- -o, --owner=OWNER: set ownership (super-user only)          
- -t, --target-directory=DIRECTORY: copy all SOURCE arguments into DIRECTORY          
- -T, --no-target-directory: treat DEST as a normal file          

#### [sync](#sync)
##### Concept: sync command synchronizes cached writes to persistent storage. If one or more files are specified, sync only them, or their containing file systems.
###### Common options:
- -d, --data: sync only file data, no unneeded metadata           
- -f, --file-system: sync the file systems that contain the files    

#### [shuf](#shuf)
##### Concept: shuf command writes a random permutation
###### Real combat:
- "shuf [OPTION] [FILE]" (file shuf) 
- Type: "shuf file.txt"                
- "shuf -i LO-HI [OPTION]" (range shuf) 
- Type: "shuf -i 1-10"                  
- "shuf -e [OPTION]... [ARG]" (list shuf)   
- Type: "shuf -e A B C D E"             
###### Common options:
- -e, --echo: treat each ARG as an input line         
- -i, --input-range=LO-HI: treat each number LO through HI as an input line               
- -n, --head-count=COUNT: output at most COUNT lines              
- -o, --output=FILE: write result to FILE instead of standard output          
- -r, --repeat: output lines can be repeated  

#### [dd](#dd)
##### Concept: dd is a command-line utility for Unix and Unix-like operating systems whose primary purpose is to convert and copy files (large file)
###### Real combat:
- Type: "dd if=/dev/sda of=/dev/sdb" (copy of a hard disk to another hard disk connected to the same system)   


- Type: "dd if=/dev/hda1 of=/home/kali/partition.img" (backup a Partition)         
- Type: "dd if=/dev/hda of=/home/kali/hdadisk.img" (create an image of a Hard Disk)        
- Type: "dd if=hdadisk.img of=/dev/hdb" (restore using the Hard Disk Image)       
- Type: "dd if=/dev/cdrom of=tgsservice.iso bs=2048" (create CDROM Backup)        
###### Explain: 
- "if" is input file      
- "of" is output file      

#### [chroot](#chroot)
##### Concept: chroot command changes the root directory. Every process/command in Linux/Unix-like systems has a current working directory called the root directory. It changes the root directory for currently running processes as well as its child processes 
###### Real combat: 
- Type: "mkdir test && cd $_ && mkdir bin lib lib64"                   
- Type: "cp -v /bin/{bash, ls} bin/" (copy bash and ls from /bin to bin/)          
- Type: "ldd /bin/bash /bin/ls" (check lib dependencies of bash and ls command)   
- Type: "cp -v /lib/x86_64-linux-gnu/{libtinfo.so.6, libc.so.6, libselinux.so.1, libc.so.6, libpcre2-8.so.0} lib/" (copy dependencies to lib/)             
- Type: "chroot /root/kali/test"              
==> From the test directory we can execute bash command and ls command          

#### [mktemp](#mktemp)
##### Concept: mktemp command creates a temporary file or directory 
###### Real combat:
- Type: "mktemp"      
- Type: "mktemp -d" (create a temporary directory)    
- Type: "mktemp tempfileXXX --suffix=HTF" (tempfilecVkHTF)   

#### [rmdir](#rmdir)
##### Concept: rmdir command is useful when you want to remove the empty directories from the filesystem in Linux
###### Real combat:
- Type: "rmdir mydir1 mydir2 mydir3"
###### Common options:
- -p, --parents: remove DIRECTORY and its ancestors; e.g., 'rmdir -p a/b/c' is similar to 'rmdir a/b/c a/b a'    
- -v, --verbose: output a diagnostic for every directory processed            

#### [shred](#shred)
##### Concept: When you delete a file from Linux or from any Operating System, then the file is not deleted permanently from the hard disk. When a file is deleted, it first gets moved to the trash and as soon as you clear off the trash the files get deleted for the file system. But the file is still there on your hard drive, and it could be recovered. When you delete a file permanently or delete it from the trash, the pointer pointing to the file leaves the address of it and the data of the file is sent to a sector in the hard disk and is considered as unallocated space and it can be recovered easily. The file gets permanently deleted when the OS writes over the sector of the file which was considered as unallocated. So, in order to delete a file completely from a hard disk “shred” is used in Linux. This command overwrites the contents of a file multiple times, using patterns chosen to maximize the destruction of the residual data, making it harder for even very expensive hardware probing to recover it.  
###### Real combat:
- "shred [OPTION] FILE"           
- Type: "shred abc.txt"                  
- Type: "shred -u filename.txt"       
###### Common options:
- -n, --iterations=N: overwrite N times instead of the default (3)            
- --random-source=FILE: get random bytes from FILE   
- -u: deallocate and remove file after overwriting            
- -f, --force: change permissions to allow writing if necessary           
- -v, --verbose: show progress                   
