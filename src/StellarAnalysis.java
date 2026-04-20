public class StellarAnalysis {
    private double temperature;
    private double radius;

    public StellarAnalysis(double temperature, double radius) {
        this.temperature = temperature;
        this.radius = radius;
    }

    public String getSpectralClass() {
        if (temperature >= 30000) {
            return "O";
        } else if(temperature >= 10000) {
            return "B";
        } else if(temperature >= 7500) {
            return "A";
        } else if(temperature >= 6000) {
            return "F";
        } else if(temperature >= 5200) {
            return "G";
        } else if(temperature >= 3700) {
            return "K";
        } else {
            return "M";
        }
    }


    public String getColor() {
        if (getSpectralClass().equals("O")) {
            return "Blue";
        } else if(getSpectralClass().equals("B")) {
            return "Blue-white";
        } else if(getSpectralClass().equals("A")) {
            return "White";
        } else if (getSpectralClass().equals("F")) {
            return "Yellow-white";
        } else if(getSpectralClass().equals("G")) {
            return "Yellow";
        } else if(getSpectralClass().equals("K")) {
            return "Orange";
        } else {
            return "Red";
        }
    }

    public double getRelativeLuminosity() {
        double radiusPart = radius * radius;
        double temperatureRatio = temperature / 5778.0;
        double temperaturePart = temperatureRatio * temperatureRatio * temperatureRatio * temperatureRatio;

        return radiusPart * temperaturePart;
    }
}
