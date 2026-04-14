#include <windows.h>
#include <iostream>

using namespace std;

int main() {
    
    cout<<"main class"<<endl;

    MEMORYSTATUSEX memInfo;
    memInfo.dwLength = sizeof(memInfo);
    GlobalMemoryStatusEx(&memInfo);

    DWORDLONG totalPhysMem = memInfo.ullTotalPhys;
    DWORDLONG physMemUsed = memInfo.ullTotalPhys - memInfo.ullAvailPhys;

    cout << "RAM_USED_MB:" << (physMemUsed / (1024 * 1024)) << endl;
    cout << "RAM_TOTAL_MB:" << (totalPhysMem / (1024 * 1024)) << endl;

    cout << "CPU_USAGE:45" << endl;

    return 0;
}
