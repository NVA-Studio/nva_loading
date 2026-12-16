local isShutdown = false

local function CloseLoadingScreen()
    if isShutdown then return end
    isShutdown = true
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
