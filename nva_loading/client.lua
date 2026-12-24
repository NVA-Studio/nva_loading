local isShutdown = false

-- Suppress GTA / FiveM native bottom-right loading spinner while loading screen is active
CreateThread(function()
    while not isShutdown do
        if BusyspinnerIsOn() then
            BusyspinnerOff()
        end
        HideHudComponentThisFrame(14) -- Custom / loading spinner component
        Wait(0)
    end
end)

-- The game can bring its spinner back after the loading screen is gone, and then nothing removes it
-- ("Loading game (2%)" stays in the corner). So it's cleared for a while longer.
local clearing, clearUntil = false, 0
local function ClearSpinner(ms)
    clearUntil = GetGameTimer() + ms
    if clearing then return end
    clearing = true
    CreateThread(function()
        while GetGameTimer() < clearUntil do
            if BusyspinnerIsOn() then BusyspinnerOff() end
            Wait(100)
        end
        clearing = false
    end)
end

local function CloseLoadingScreen()
    if isShutdown then return end
    isShutdown = true
    BusyspinnerOff()
    ShutdownLoadingScreen()
    ShutdownLoadingScreenNui()
    ClearSpinner(45000)
    Wait(100)
    SetBigmapActive(false, false)
    DisplayRadar(true)
end

AddEventHandler('playerSpawned', function()
    Wait(600)
    CloseLoadingScreen()
    ClearSpinner(20000)
end)

CreateThread(function()
    while not NetworkIsSessionStarted() do
        Wait(250)
    end
    while not DoesEntityExist(PlayerPedId()) do
        Wait(250)
    end
    Wait(3500)
    CloseLoadingScreen()
end)
