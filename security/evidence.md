# Module 6: Security evidence

### net localgroup Administrators
```
Alias name     Administrators
Comment        Administrators have complete and unrestricted access to the computer/domain

Members

-------------------------------------------------------------------------------
Administrator
user
The command completed successfully.
```

### net accounts
```
Force user logoff how long after time expires?:       Never
Minimum password age (days):                          0
Maximum password age (days):                          42
Minimum password length:                              0
Length of password history maintained:                None
Lockout threshold:                                    Never
Lockout duration (minutes):                           30
Lockout observation window (minutes):                 30
Computer role:                                        WORKSTATION
The command completed successfully.
```

### net accounts /minpwlen:8 /maxpwage:90
```
The command completed successfully.
```

### net accounts
```
Force user logoff how long after time expires?:       Never
Minimum password age (days):                          0
Maximum password age (days):                          90
Minimum password length:                              8
Length of password history maintained:                None
Lockout threshold:                                    Never
Lockout duration (minutes):                           30
Lockout observation window (minutes):                 30
Computer role:                                        WORKSTATION
The command completed successfully.
```

### netsh advfirewall firewall add rule name="Block Telnet 23" dir=in action=block protocol=TCP localport=23
```
Ok.
```

### netsh advfirewall firewall show rule name="Block Telnet 23"
```
Rule Name:                            Block Telnet 23
----------------------------------------------------------------------
Enabled:                              Yes
Direction:                            In
Profiles:                             Domain,Private,Public
Grouping:                             
LocalIP:                              Any
RemoteIP:                             Any
Protocol:                             TCP
LocalPort:                            23
RemotePort:                           Any
Edge traversal:                       No
Action:                               Block
Ok.
```

### net share TechNova_Share=C:\TechNova_Share /grant:opsuser,READ /grant:Administrators,FULL
```
TechNova_Share was shared successfully.
```

### net share TechNova_Share
```
Share name        TechNova_Share
Path              C:\TechNova_Share
Remark            
Maximum users     No limit
Users             
Caching           Manual caching of documents
Permission        DESKTOP-DI51BJ1\opsuser, READ
                  BUILTIN\Administrators, FULL

The command completed successfully.
```

### Get-MpComputerStatus | Select-Object AntivirusEnabled,RealTimeProtectionEnabled,QuickScanEndTime
```
AntivirusEnabled RealTimeProtectionEnabled QuickScanEndTime     
---------------- ------------------------- ----------------     
            True                      True 12/23/2026 1:24:23 PM
```
