# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - img "Background" [ref=e7]
      - img "Logo" [ref=e8]
      - generic [ref=e9]:
        - heading "Powered By" [level=1] [ref=e10]
        - heading "ARIVPAY LIMITED" [level=1] [ref=e11]
    - generic [ref=e13]:
      - generic [ref=e14]:
        - heading "WELCOME" [level=1] [ref=e15]
        - paragraph [ref=e16]:
          - text: Login to your account or
          - text: create a new account to get started
      - generic [ref=e17]:
        - generic [ref=e19]:
          - img [ref=e20]
          - textbox "Username" [ref=e22]:
            - /placeholder: Enter Your Email Address
          - generic [ref=e23]: Username
        - generic [ref=e25]:
          - img [ref=e26]
          - textbox "Password" [ref=e28]:
            - /placeholder: Enter Password
          - generic [ref=e29]: Password
          - img [ref=e30] [cursor=pointer]
      - button "Forgot Password?" [ref=e32] [cursor=pointer]
      - generic [ref=e33]:
        - button "Login" [ref=e34] [cursor=pointer]:
          - heading "Login" [level=1] [ref=e35]
        - button "Create Account" [ref=e36] [cursor=pointer]:
          - heading "Create Account" [level=1] [ref=e37]
  - region "Notifications Alt+T"
```