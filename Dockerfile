
# Etapa 1: Compilação
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ["cse325-team-07.csproj", "./"]
RUN dotnet restore "cse325-team-07.csproj"

COPY . .
RUN dotnet publish "cse325-team-07.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Etapa 2: Execução
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_HTTP_PORTS=10000
EXPOSE 10000

ENTRYPOINT ["dotnet", "cse325-team-07.dll"]
