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

local function CloseLoadingScreen()
    if isShutdown then return end
    isShutdown = true
    BusyspinnerOff()
    ShutdownLoadingScreen()
    ShutdownLoadingScreenNui()
    Wait(100)
    SetBigmapActive(false, false)
    DisplayRadar(true)
end

AddEventHandler('playerSpawned', function()
    Wait(600)
    CloseLoadingScreen()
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
