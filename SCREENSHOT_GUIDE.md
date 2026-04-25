# 📸 Screenshot Guide for Git Workflow Submission

## Required Screenshots for Academic Submission

This guide will help you capture all necessary screenshots to demonstrate your Git workflow.

---

## 🎯 Screenshot Checklist

- [ ] Git log graph
- [ ] Branch list
- [ ] Commit details
- [ ] Git status
- [ ] File changes
- [ ] GitHub repository (optional)

---

## 📋 Step-by-Step Screenshot Instructions

### Screenshot 1: Git Log Graph
**Purpose**: Show complete commit history with branches and merges

**Command**:
```powershell
git log --oneline --graph --all -15
```

**What to capture**:
- The entire graph showing branches
- Merge commits
- Feature commits
- Initial commit

**Expected output**:
```
* 2a157ac (HEAD -> main) docs: add Git workflow summary
*   a6a6eba Merge bugfix-login-error into main
|\
| * d7f5e2e (bugfix-login-error) fix: resolve authentication errors
|/
*   60190c8 Merge feature-booking-system into main
|\
| * bc32842 (feature-booking-system) feat: implement booking system
|/
*   3675903 Merge feature-ui-update into main
|\
| * dd2b069 (feature-ui-update) feat: enhance homepage UI/UX
|/
* 0841794 Initial commit of EzyFix project
```

**Save as**: `screenshots/1-git-log-graph.png`

---

### Screenshot 2: Branch List
**Purpose**: Show all branches created

**Command**:
```powershell
git branch -a
```

**What to capture**:
- All local branches
- Current branch (marked with *)
- Remote branches

**Expected output**:
```
  bugfix-login-error
  feature-booking-system
  feature-ui-update
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
```

**Save as**: `screenshots/2-branch-list.png`

---

### Screenshot 3: Detailed Commit View
**Purpose**: Show detailed information of a feature commit

**Command**:
```powershell
git show dd2b069
```

**What to capture**:
- Commit hash
- Author name and email
- Commit date
- Commit message
- File changes

**Save as**: `screenshots/3-commit-details.png`

---

### Screenshot 4: Git Status
**Purpose**: Show clean working directory

**Command**:
```powershell
git status
```

**Expected output**:
```
On branch main
Your branch is ahead of 'origin/main' by 8 commits.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean
```

**Save as**: `screenshots/4-git-status.png`

---

### Screenshot 5: Commit Count
**Purpose**: Show total number of commits

**Command**:
```powershell
git rev-list --count HEAD
```

**Expected output**:
```
104
```

**Save as**: `screenshots/5-commit-count.png`

---

### Screenshot 6: File Changes in Commit
**Purpose**: Show what files were changed in a specific commit

**Command**:
```powershell
git show --stat dd2b069
```

**What to capture**:
- Files modified
- Lines added/removed
- Summary statistics

**Save as**: `screenshots/6-file-changes.png`

---

### Screenshot 7: Merge Commit Details
**Purpose**: Show merge commit information

**Command**:
```powershell
git show a6a6eba
```

**What to capture**:
- Merge commit message
- Branches merged
- Files affected

**Save as**: `screenshots/7-merge-commit.png`

---

### Screenshot 8: Git Configuration
**Purpose**: Show Git user configuration

**Command**:
```powershell
git config --list | Select-String "user"
```

**Expected output**:
```
user.email=milindlanje125@gmail.com
user.name=Milind Lanje
```

**Save as**: `screenshots/8-git-config.png`

---

### Screenshot 9: Repository Structure
**Purpose**: Show project folder structure

**Command**:
```powershell
tree /F /A | Select-Object -First 50
```

**Alternative** (if tree not available):
```powershell
Get-ChildItem -Recurse -Depth 2 | Select-Object FullName
```

**Save as**: `screenshots/9-repo-structure.png`

---

### Screenshot 10: GitHub Repository (Optional)
**Purpose**: Show remote repository on GitHub

**Steps**:
1. Push to GitHub (if not already done):
   ```powershell
   git push -u origin main
   git push --all origin
   ```

2. Open browser and navigate to your GitHub repository

3. Capture screenshots of:
   - Repository home page
   - Commits page
   - Network graph (Insights → Network)
   - Branches page

**Save as**: 
- `screenshots/10a-github-home.png`
- `screenshots/10b-github-commits.png`
- `screenshots/10c-github-network.png`
- `screenshots/10d-github-branches.png`

---

## 🖼️ How to Take Screenshots

### Windows (PowerShell Terminal)

**Method 1: Snipping Tool**
1. Press `Windows + Shift + S`
2. Select area to capture
3. Screenshot saved to clipboard
4. Paste into Paint or image editor
5. Save with appropriate filename

**Method 2: Full Window Capture**
1. Click on PowerShell window
2. Press `Alt + Print Screen`
3. Paste into image editor
4. Save with appropriate filename

**Method 3: Windows Snip & Sketch**
1. Press `Windows + Shift + S`
2. Choose rectangular snip
3. Select the terminal area
4. Click notification to edit and save

---

## 📁 Organizing Screenshots

Create a folder structure:

```
DoorStepService/
├── screenshots/
│   ├── 1-git-log-graph.png
│   ├── 2-branch-list.png
│   ├── 3-commit-details.png
│   ├── 4-git-status.png
│   ├── 5-commit-count.png
│   ├── 6-file-changes.png
│   ├── 7-merge-commit.png
│   ├── 8-git-config.png
│   ├── 9-repo-structure.png
│   └── github/
│       ├── 10a-github-home.png
│       ├── 10b-github-commits.png
│       ├── 10c-github-network.png
│       └── 10d-github-branches.png
└── ...
```

---

## 📝 Screenshot Annotations (Optional)

For better presentation, you can annotate screenshots:

1. **Highlight important parts**:
   - Circle branch names
   - Highlight merge commits
   - Point out commit messages

2. **Add text labels**:
   - "Initial Commit"
   - "Feature Branch"
   - "Merge Commit"

3. **Use arrows**:
   - Point to specific commits
   - Show branch flow
   - Indicate merge points

**Tools for annotation**:
- Microsoft Paint
- Paint 3D
- Snip & Sketch
- PowerPoint
- Online tools (Canva, Photopea)

---

## 📊 Creating a Screenshot Document

### Option 1: Word Document

Create a Word document with:

```
Title: Git Workflow Demonstration - EzyFix Project
Student: Milind Lanje
Date: April 25, 2026

1. Git Log Graph
   [Insert screenshot]
   Description: Shows complete commit history with branches

2. Branch List
   [Insert screenshot]
   Description: All branches created during workflow

... (continue for all screenshots)
```

### Option 2: PowerPoint Presentation

Create slides with:
- Title slide with project info
- One screenshot per slide
- Brief description under each screenshot
- Summary slide at the end

### Option 3: PDF Document

1. Create Word document with screenshots
2. Export as PDF
3. Name: `EzyFix_Git_Workflow_Screenshots.pdf`

---

## ✅ Final Checklist

Before submission, verify:

- [ ] All screenshots are clear and readable
- [ ] Terminal text is visible
- [ ] No sensitive information visible (passwords, tokens)
- [ ] Screenshots are properly named
- [ ] Screenshots are organized in folder
- [ ] Optional: Screenshots are annotated
- [ ] Optional: Screenshots compiled into document
- [ ] File sizes are reasonable (< 5MB each)

---

## 🎨 Screenshot Quality Tips

1. **Use high resolution**: Ensure text is readable
2. **Full terminal width**: Don't cut off important information
3. **Consistent sizing**: All screenshots similar size
4. **Good contrast**: Dark terminal on light background or vice versa
5. **Clean background**: Close unnecessary windows
6. **Proper lighting**: If taking photo of screen (not recommended)

---

## 📤 Submission Format

### For Email Submission
Create a ZIP file:
```
EzyFix_Git_Workflow_Submission.zip
├── screenshots/
├── documentation/
│   ├── README.md
│   ├── GIT_WORKFLOW.md
│   ├── GIT_WORKFLOW_SUMMARY.md
│   └── git-history.txt
└── README.txt (submission instructions)
```

### For Physical Submission
Print screenshots and create a portfolio:
1. Cover page with project details
2. Table of contents
3. Screenshots with descriptions
4. Git history printout
5. Documentation printouts

---

## 🚀 Quick Screenshot Script

Save this as `take-screenshots.ps1`:

```powershell
# Create screenshots directory
New-Item -Path "screenshots" -ItemType Directory -Force

Write-Host "Taking Git workflow screenshots..." -ForegroundColor Cyan

Write-Host "`n1. Git log graph - Press Enter when ready to capture"
Read-Host
git log --oneline --graph --all -15

Write-Host "`n2. Branch list - Press Enter when ready to capture"
Read-Host
git branch -a

Write-Host "`n3. Git status - Press Enter when ready to capture"
Read-Host
git status

Write-Host "`n4. Commit count - Press Enter when ready to capture"
Read-Host
git rev-list --count HEAD

Write-Host "`nAll commands executed. Capture screenshots and save to screenshots/ folder" -ForegroundColor Green
```

Run with:
```powershell
.\take-screenshots.ps1
```

---

## 📞 Need Help?

If screenshots are unclear or you need assistance:
1. Increase terminal font size
2. Use full-screen terminal
3. Adjust terminal colors for better contrast
4. Try different screenshot tools

---

**🎉 You're ready to capture professional Git workflow screenshots!**

---

**Last Updated**: April 25, 2026  
**Version**: 1.0.0
