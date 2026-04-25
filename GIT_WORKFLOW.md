# 🌿 EzyFix - Complete Git Workflow Guide

This document demonstrates professional Git usage for the EzyFix project, suitable for academic submissions and industry standards.

---

## 📋 Table of Contents

1. [Initial Setup](#initial-setup)
2. [Branch Management](#branch-management)
3. [Feature Development Workflow](#feature-development-workflow)
4. [Commit History](#commit-history)
5. [Merge Strategy](#merge-strategy)
6. [Remote Repository](#remote-repository)
7. [Best Practices](#best-practices)

---

## 🚀 Initial Setup

### Step 1: Verify Git Installation
```powershell
git --version
```

### Step 2: Configure Git (First Time Only)
```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 3: Check Current Status
```powershell
cd DoorStepService
git status
```

### Step 4: Stage All Current Changes
```powershell
# Add all files
git add .

# Check what's staged
git status
```

### Step 5: Create Initial Commit
```powershell
git commit -m "Initial commit of EzyFix project

- Complete MERN stack implementation
- Admin, User, and Service Provider modules
- MongoDB Atlas integration
- JWT authentication
- Cloudinary image upload
- Email OTP verification
- Razorpay payment integration
- Real-time slot booking system"
```

---

## 🌳 Branch Management

### View All Branches
```powershell
git branch -a
```

### Create and Switch to New Branch
```powershell
# Method 1: Create and switch
git checkout -b feature-ui-update

# Method 2: Using switch (Git 2.23+)
git switch -c feature-ui-update
```

### Switch Between Branches
```powershell
# Switch to main
git checkout main

# Switch to feature branch
git checkout feature-ui-update
```

### Delete a Branch
```powershell
# Delete local branch
git branch -d feature-name

# Force delete
git branch -D feature-name
```

---

## 💻 Feature Development Workflow

### Feature 1: UI Update

#### Step 1: Create Feature Branch
```powershell
git checkout main
git checkout -b feature-ui-update
```

#### Step 2: Make Changes
**File: `client/src/pages/public/home.jsx`**
```javascript
// Enhanced homepage with better UI/UX
// - Added hero section with animations
// - Improved service card design
// - Added testimonials section
// - Responsive design improvements
```

**File: `client/src/components/PublicNavbar.jsx`**
```javascript
// Updated navbar design
// - Modern gradient background
// - Improved mobile responsiveness
// - Added smooth scroll effects
```

#### Step 3: Stage and Commit Changes
```powershell
# Check what changed
git status

# Stage specific files
git add client/src/pages/public/home.jsx
git add client/src/components/PublicNavbar.jsx

# Or stage all changes
git add .

# Commit with descriptive message
git commit -m "feat: enhance homepage UI/UX

- Add animated hero section with call-to-action
- Redesign service cards with hover effects
- Implement testimonials carousel
- Improve mobile responsiveness
- Add smooth scroll navigation
- Update color scheme for better accessibility

Closes #UI-001"
```

#### Step 4: Push to Remote (Optional)
```powershell
git push origin feature-ui-update
```

#### Step 5: Merge to Main
```powershell
# Switch to main branch
git checkout main

# Merge feature branch
git merge feature-ui-update

# Push to remote
git push origin main
```

---

### Feature 2: Booking System Enhancement

#### Step 1: Create Feature Branch
```powershell
git checkout main
git checkout -b feature-booking-system
```

#### Step 2: Make Changes
**File: `api/controller/userController.js`**
```javascript
// Enhanced booking functionality
// - Added booking validation
// - Implemented slot conflict detection
// - Added booking confirmation emails
// - Improved error handling
```

**File: `api/controller/serviceProviderController.js`**
```javascript
// Improved slot management
// - Dynamic slot generation based on provider availability
// - Real-time slot availability checking
// - Booking status updates
```

#### Step 3: Commit Changes
```powershell
git add api/controller/userController.js
git add api/controller/serviceProviderController.js

git commit -m "feat: enhance booking system with real-time slot management

- Implement dynamic hourly slot generation
- Add slot conflict detection algorithm
- Integrate booking confirmation emails
- Add validation for booking date and time
- Improve error handling and user feedback
- Add booking cancellation feature

Features:
- Real-time slot availability
- Automatic email notifications
- Booking history tracking
- Provider availability management

Closes #BOOK-002"
```

#### Step 4: Merge to Main
```powershell
git checkout main
git merge feature-booking-system
git push origin main
```

---

### Feature 3: Login Error Fix

#### Step 1: Create Bugfix Branch
```powershell
git checkout main
git checkout -b bugfix-login-error
```

#### Step 2: Make Changes
**File: `client/src/pages/admin/AdminLogin.jsx`**
```javascript
// Fixed login authentication issues
// - Corrected JWT token handling
// - Fixed password validation
// - Improved error messages
```

**File: `api/middlewares/authMiddleware.js`**
```javascript
// Fixed authentication middleware
// - Corrected token verification
// - Added token expiry handling
// - Improved error responses
```

#### Step 3: Commit Changes
```powershell
git add client/src/pages/admin/AdminLogin.jsx
git add api/middlewares/authMiddleware.js

git commit -m "fix: resolve login authentication errors

Issues Fixed:
- JWT token not being stored correctly in localStorage
- Password validation failing for special characters
- Token expiry not handled properly
- Incorrect error messages displayed to users

Changes:
- Update token storage mechanism
- Fix password regex validation
- Add token refresh logic
- Improve error message clarity
- Add loading states during authentication

Fixes #BUG-003"
```

#### Step 4: Merge to Main
```powershell
git checkout main
git merge bugfix-login-error
git push origin main
```

---

## 📊 Commit History

### View Commit History
```powershell
# Simple log
git log

# One-line format
git log --oneline

# Graph view
git log --oneline --graph --all

# Detailed graph
git log --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset' --abbrev-commit
```

### Example Commit History Output
```
* a1b2c3d (HEAD -> main) fix: resolve login authentication errors
* d4e5f6g feat: enhance booking system with real-time slot management
* g7h8i9j feat: enhance homepage UI/UX
* j0k1l2m Initial commit of EzyFix project
```

### View Changes in a Commit
```powershell
git show a1b2c3d
```

### View File History
```powershell
git log --follow client/src/pages/admin/AdminLogin.jsx
```

---

## 🔀 Merge Strategy

### Fast-Forward Merge (Default)
```powershell
git checkout main
git merge feature-ui-update
```

### No Fast-Forward Merge (Preserve Branch History)
```powershell
git checkout main
git merge --no-ff feature-booking-system -m "Merge feature-booking-system into main"
```

### Squash Merge (Combine All Commits)
```powershell
git checkout main
git merge --squash feature-ui-update
git commit -m "feat: complete UI update feature"
```

### Resolve Merge Conflicts
```powershell
# If conflicts occur
git status

# Edit conflicting files manually
# Look for conflict markers: <<<<<<<, =======, >>>>>>>

# After resolving
git add <resolved-files>
git commit -m "merge: resolve conflicts between main and feature-branch"
```

---

## 🌐 Remote Repository

### Add Remote Repository
```powershell
# Add GitHub remote
git remote add origin https://github.com/yourusername/ezyfix.git

# Verify remote
git remote -v
```

### Push to Remote
```powershell
# Push main branch
git push -u origin main

# Push feature branch
git push origin feature-ui-update

# Push all branches
git push --all origin
```

### Pull from Remote
```powershell
# Pull latest changes
git pull origin main

# Pull with rebase
git pull --rebase origin main
```

### Clone Repository
```powershell
git clone https://github.com/yourusername/ezyfix.git
cd ezyfix
```

---

## 📝 Best Practices

### 1. Commit Message Guidelines

**Good Commit Messages:**
```
✅ feat: add user authentication system
✅ fix: resolve payment gateway timeout issue
✅ docs: update API documentation
✅ refactor: optimize database queries
✅ style: format code according to ESLint rules
```

**Bad Commit Messages:**
```
❌ fixed stuff
❌ updates
❌ changes
❌ asdf
❌ final version
```

### 2. Commit Frequency
- Commit often, but make each commit meaningful
- Each commit should represent a logical unit of work
- Don't commit broken code to main branch

### 3. Branch Naming
```
feature/user-authentication
feature/payment-integration
bugfix/login-error
bugfix/booking-validation
hotfix/security-patch
release/v1.0.0
```

### 4. Before Committing
```powershell
# Check status
git status

# Review changes
git diff

# Stage selectively
git add -p

# Verify staged changes
git diff --staged
```

### 5. Undo Changes

**Undo Unstaged Changes:**
```powershell
git restore <file>
```

**Undo Staged Changes:**
```powershell
git restore --staged <file>
```

**Undo Last Commit (Keep Changes):**
```powershell
git reset --soft HEAD~1
```

**Undo Last Commit (Discard Changes):**
```powershell
git reset --hard HEAD~1
```

### 6. Stash Changes
```powershell
# Save changes temporarily
git stash

# List stashes
git stash list

# Apply latest stash
git stash apply

# Apply and remove stash
git stash pop
```

---

## 🎯 Complete Workflow Example

### Scenario: Adding a New Feature

```powershell
# 1. Start from main branch
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature-payment-integration

# 3. Make changes to files
# ... edit files ...

# 4. Check what changed
git status
git diff

# 5. Stage changes
git add api/controller/paymentController.js
git add client/src/pages/user/Payment.jsx

# 6. Commit with descriptive message
git commit -m "feat: integrate Razorpay payment gateway

- Add payment controller with order creation
- Implement payment verification
- Add payment success/failure pages
- Integrate with booking system
- Add payment history tracking

Closes #PAY-001"

# 7. Push to remote
git push origin feature-payment-integration

# 8. Create Pull Request on GitHub (if using)
# ... create PR ...

# 9. After approval, merge to main
git checkout main
git merge feature-payment-integration

# 10. Push main to remote
git push origin main

# 11. Delete feature branch
git branch -d feature-payment-integration
git push origin --delete feature-payment-integration
```

---

## 📈 Visualizing Git History

### Install Git Graph Extension (VS Code)
```
Extension: Git Graph by mhutchie
```

### Command Line Visualization
```powershell
# Beautiful graph
git log --all --decorate --oneline --graph

# Alias for easier use
git config --global alias.lg "log --all --decorate --oneline --graph"

# Now use
git lg
```

---

## 🔍 Useful Git Commands

### Information Commands
```powershell
git status                    # Show working tree status
git log                       # Show commit history
git diff                      # Show changes
git branch                    # List branches
git remote -v                 # Show remotes
```

### Branch Commands
```powershell
git branch <name>             # Create branch
git checkout <name>           # Switch branch
git checkout -b <name>        # Create and switch
git branch -d <name>          # Delete branch
git branch -m <old> <new>     # Rename branch
```

### Merge Commands
```powershell
git merge <branch>            # Merge branch
git merge --no-ff <branch>    # No fast-forward merge
git merge --squash <branch>   # Squash merge
git merge --abort             # Abort merge
```

### Remote Commands
```powershell
git remote add <name> <url>   # Add remote
git push <remote> <branch>    # Push to remote
git pull <remote> <branch>    # Pull from remote
git fetch <remote>            # Fetch from remote
git clone <url>               # Clone repository
```

---

## ✅ Checklist for Academic Submission

- [ ] Repository initialized with `git init`
- [ ] Proper `.gitignore` file created
- [ ] Initial commit with project description
- [ ] At least 3 feature/bugfix branches created
- [ ] Meaningful commits on each branch
- [ ] Branches merged back to main
- [ ] Commit history visible with `git log --graph`
- [ ] README.md with project documentation
- [ ] GIT_WORKFLOW.md with workflow explanation
- [ ] Remote repository on GitHub (optional)
- [ ] Clean commit messages following conventions
- [ ] No sensitive data (passwords, API keys) committed

---

## 📚 Additional Resources

- [Git Official Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)
- [Git Branching Model](https://nvie.com/posts/a-successful-git-branching-model/)

---

**Happy Coding! 🚀**
