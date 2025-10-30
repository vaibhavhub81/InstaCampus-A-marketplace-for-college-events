@echo off
REM =========================================
REM Create React Admin Frontend Folder Structure
REM =========================================

REM Create main src folder
mkdir src

REM Create files in src root
echo.> src\index.js
echo.> src\App.js

REM Create theme folder and file
mkdir src\theme
echo.> src\theme\ThemeProvider.js

REM Create context folder and file
mkdir src\context
echo.> src\context\AuthContext.js

REM Create utils folder and file
mkdir src\utils
echo.> src\utils\PrivateRoute.js

REM Create components/common folder and files
mkdir src\components
mkdir src\components\common
echo.> src\components\common\AppBarHeader.js
echo.> src\components\common\SidebarNav.js
echo.> src\components\common\StatCard.js
echo.> src\components\common\ChartCard.js
echo.> src\components\common\BookingModal.js
echo.> src\components\common\ChatBox.js

REM Create pages/admin folder and files
mkdir src\pages
mkdir src\pages\admin
echo.> src\pages\admin\Login.js
echo.> src\pages\admin\Dashboard.js
echo.> src\pages\admin\ManageVendors.js
echo.> src\pages\admin\ManageColleges.js
echo.> src\pages\admin\Reports.js
echo.> src\pages\admin\Disputes.js
echo.> src\pages\admin\MarketplaceControl.js

echo Folder structure created successfully!
pause
