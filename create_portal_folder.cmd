@echo off
REM =========================================
REM Create React Portal Frontend Folder Structure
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

REM Create data folder and dummyVendors.js
mkdir src\data
echo.> src\data\dummyVendors.js

REM Create pages/landing folder and file
mkdir src\pages
mkdir src\pages\landing
echo.> src\pages\landing\RoleSelection.js

REM Create pages/auth folder and files
mkdir src\pages\auth
echo.> src\pages\auth\CollegeLogin.js
echo.> src\pages\auth\VendorLogin.js
echo.> src\pages\auth\CollegeRegister.js
echo.> src\pages\auth\VendorRegister.js

REM Create pages/college folder and files
mkdir src\pages\college
echo.> src\pages\college\Marketplace.js
echo.> src\pages\college\VendorDetails.js
echo.> src\pages\college\MyBookings.js
echo.> src\pages\college\CollegeDashboard.js

REM Create pages/vendor folder and files
mkdir src\pages\vendor
echo.> src\pages\vendor\VendorDashboard.js
echo.> src\pages\vendor\ManageServices.js
echo.> src\pages\vendor\ViewBookings.js

echo Portal frontend folder structure created successfully!
pause
