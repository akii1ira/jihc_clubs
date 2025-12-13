package utils

import (
    "context"
    "time"
    "google.golang.org/api/sheets/v4"
    "google.golang.org/api/option"
	"fmt"
)

var SPREADSHEET_ID = "1dSaZPfbDr-XYxHBN10VYNQ3ZaMgD2CvwqFpxCbtlNMo"

// func AddToGoogleSheet(ctx context.Context, name, email, club string) error {
//     srv, err := sheets.NewService(ctx, option.WithCredentialsFile("service-account.json"))
//     if err != nil {
//         return err
//     }

//     values := []interface{}{
//         name, email, club, time.Now().Format("2006-01-02 15:04"),
//     }

//     _, err = srv.Spreadsheets.Values.Append(
//         SPREADSHEET_ID,
//         "Sheet1!A:D",
//         &sheets.ValueRange{Values: [][]interface{}{values}},
//     ).ValueInputOption("RAW").Do()

//     return err
// }
func AddToGoogleSheet(ctx context.Context, name, email, club string) error {
    srv, err := sheets.NewService(ctx, option.WithCredentialsFile("credentials.json"))
    if err != nil {
        return fmt.Errorf("failed to create sheets service: %v", err)
    }

    values := []interface{}{
        name, email, club, time.Now().Format("2006-01-02 15:04"),
    }

    resp, err := srv.Spreadsheets.Values.Append(
        SPREADSHEET_ID,
        "Лист1!A:D",
        &sheets.ValueRange{Values: [][]interface{}{values}},
    ).ValueInputOption("RAW").Do()

    if err != nil {
        return fmt.Errorf("failed to append to sheet: %v", err)
    }

    fmt.Printf("Appended row, updates: %v\n", resp.Updates)
    return nil
}
