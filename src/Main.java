import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter star surface temperature in Kelvin: ");
        double starTemperature = scanner.nextDouble();

        System.out.print("Enter star radius relative to the Sun: ");
        double starRadius = scanner.nextDouble();

        StellarAnalysis star = new StellarAnalysis(starTemperature, starRadius);

        System.out.print("Enter planet mass in Earth masses: ");
        double planetMass = scanner.nextDouble();

        System.out.print("Enter planet radius in Earth radii: ");
        double planetRadius = scanner.nextDouble();

        System.out.print("Enter distance from the star in AU: ");
        double distanceFromStar = scanner.nextDouble();

        Planet planet = new Planet(planetMass, planetRadius, distanceFromStar);

        HabitabilityCalculator calculator = new HabitabilityCalculator();
        double luminosity = star.getRelativeLuminosity();

        System.out.println();
        System.out.println("Star Analysis");
        System.out.println("Spectral Class: " + star.getSpectralClass());
        System.out.println("Color: " + star.getColor());
        System.out.println("Relative Luminosity (In Solar Luminosities): " + star.getRelativeLuminosity());

        System.out.println();
        System.out.println("Planet Analysis");
        System.out.println("Planet Mass: " + planet.getMass() + " Jupiter masses");
        System.out.println("Planet Radius: " + planet.getRadius() + " Jupiter radii");
        System.out.println("Distance From Star: " + planet.getDistanceFromStar() + " AU");
        System.out.println("Mass Compared to Jupiter: " + planet.compareMassToJupiter());
        System.out.println("Radius Compared to Jupiter: " + planet.compareRadiusToJupiter());
        System.out.println("Habitable Zone Inner Boundary: " + calculator.getInnerBoundary(luminosity) + " AU");
        System.out.println("Habitable Zone Outer Boundary: " + calculator.getOuterBoundary(luminosity) + " AU");
        System.out.println("In Habitable Zone: " + calculator.isInHabitableZone(planet, luminosity));
        System.out.println("Potentially Habitable: " + calculator.isPotentiallyHabitable(planet, luminosity));

        scanner.close();
    }
}
